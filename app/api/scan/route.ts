import { NextRequest, NextResponse } from "next/server";
import { scrapeWebsite } from "@/lib/scraper";
import { getPageStructure } from "@/ai/chains/structure.chain";
import { scoreContent } from "@/ai/chains/scoring.chain";
import { extractIssues } from "@/ai/chains/issues.chain";
import { extractQuickWins } from "@/ai/chains/quickwins.chain";
import { calculateRevenueImpact, RevenueModelInput } from "@/lib/revenue-model";
import { prisma } from "@/lib/prisma";
import { ScanReport } from "@/types/scan.types";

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

    // Pre-check credits (Quick)
    const activeUser = (await prisma.user.findFirst({ where: { email: "founder@conversionos.com" }})) as any;
    if (activeUser && activeUser.credits < 10) {
      return NextResponse.json({ error: "Insufficient credits (need 10)." }, { status: 403 });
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
    // Friction Reduction is sum of estimated lifts from top 3 issues roughly.
    // Or we map the friction score to a standard offset. Let's use (100 - score.overallScore) / 2
    // If score is 80, friction is 20, estimated relief is 10%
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

    // 5. Store in Database and Deduct Credits (Sequential to avoid transaction timeouts)
    console.log(`[Scan] AI tasks complete. Persisting results...`);

    // Fetch user again right before DB ops (to ensure fresh connection)
    let user = await prisma.user.findUnique({ where: { email: "founder@conversionos.com" }});
    
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: "founder@conversionos.com",
          name: "Test Founder",
          credits: 190, // Initial 200 - 10 for this scan
        } as any
      });
    } else {
      // Deduct credits
      await prisma.user.update({
        where: { id: user.id },
        data: { credits: { decrement: 10 } } as any
      });
    }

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
