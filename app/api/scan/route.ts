import { NextRequest, NextResponse } from "next/server";
import { scrapeWebsite } from "@/lib/scraper";
import { getPageStructure } from "@/ai/chains/structure.chain";
import { scoreContent } from "@/ai/chains/scoring.chain";
import { extractIssues } from "@/ai/chains/issues.chain";
import { extractQuickWins } from "@/ai/chains/quickwins.chain";
import { calculateRevenueImpact, RevenueModelInput } from "@/lib/revenue-model";
import { prisma } from "@/lib/prisma";
import { ScanReport } from "@/types/scan.types";
import { CREDIT_COSTS, deductCredits, getOrCreateTestUser } from "@/lib/credits";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url, monthlyTraffic, currentCR, avgOrderValue, aiProvider, aiModel } = body;

    const aiConfig = {
      provider: aiProvider || "openrouter",
      modelName: aiModel || "nvidia/nemotron-3-nano-30b-a3b:free"
    };

    // Verify URL
    if (!url) return NextResponse.json({ error: "URL is required" }, { status: 400 });

    const user = await getOrCreateTestUser();

    // Pre-check credits (Quick)
    if (user.credits < CREDIT_COSTS.SCAN) {
      return NextResponse.json({ 
        error: `Insufficient credits. Need ${CREDIT_COSTS.SCAN} for Website Scan.` 
      }, { status: 403 });
    }

    // 1. Scrape Text
    console.log(`[Scan] Scrape initiating for ${url}...`);
    const pageText = await scrapeWebsite(url);
    if (!pageText || pageText.length < 50) {
      return NextResponse.json({ error: "Could not extract enough text from the page." }, { status: 400 });
    }

    // 2. Extract Structural Content (Chain 1)
    console.log(`[Scan] AI: Extracting structure...`);
    const structuredContent = await getPageStructure(url, pageText);

    // 3. Parallel Execution: Scoring, Issues, Quick Wins (Chains 2, 3, 4)
    console.log(`[Scan] AI: Evaluating content in parallel with ${aiConfig.provider}/${aiConfig.modelName}...`);
    const [score, issues, quickWins] = await Promise.all([
      scoreContent(url, structuredContent, aiConfig as any),
      extractIssues(url, structuredContent, aiConfig as any),
      extractQuickWins(url, structuredContent, aiConfig as any)
    ]);

    // 4. Revenue Leakage Modeling
    const frictionReductionPercent = (100 - score.overallScore) / 2;
    
    const revenueInput: RevenueModelInput = {
      monthlyTraffic: monthlyTraffic || 5000,
      currentCR: currentCR || 2.0,
      avgOrderValue: avgOrderValue || 50,
      frictionReductionPercent: Math.max(0, frictionReductionPercent),
    };

    const revenueModelOutput = calculateRevenueImpact(revenueInput);

    // Aggregate into ScanReport shape
    const reportJson: ScanReport = {
      score: score as any,
      issues: issues as any,
      quickWins: quickWins as any
    };

    // 5. Store in Database and Deduct Credits
    console.log(`[Scan] AI tasks complete. Persisting results...`);

    // Create scan record
    const scan = await prisma.scan.create({
      data: {
        userId: user.id,
        url,
        frictionScore: Math.round(100 - score.overallScore),
        revenueLeakage: revenueModelOutput.revenueLift,
        reportJson: reportJson as any,
        aiProvider: aiConfig.provider,
        aiModel: aiConfig.modelName,
      } as any
    });

    // Centralized deduction
    await deductCredits(user.email, CREDIT_COSTS.SCAN);

    console.log(`[Scan] Completed completely for ${url}. ScanID: ${scan.id}`);
    
    return NextResponse.json({
      scanId: scan.id,
      revenueProjection: revenueModelOutput,
      report: reportJson
    });
    
  } catch (error: any) {
    console.error("[Scan Error]", error);
    return NextResponse.json({ error: error.message || "Internal scan error" }, { status: 500 });
  }
}
