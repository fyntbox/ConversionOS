import { NextRequest, NextResponse } from "next/server";
import { scrapeWebsite } from "@/lib/scraper";
import { getPageStructure } from "@/ai/chains/structure.chain";
import { compareWebsites } from "@/ai/chains/compare.chain";
import { prisma } from "@/lib/prisma";
import { CREDIT_COSTS, deductCredits, getOrCreateTestUser } from "@/lib/credits";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { yourUrl, competitorUrl, aiProvider, aiModel } = body;

    if (!yourUrl || !competitorUrl) {
      return NextResponse.json({ error: "Both URLs are required" }, { status: 400 });
    }

    const user = await getOrCreateTestUser();

    // Pre-check credits
    if (user.credits < CREDIT_COSTS.COMPETITOR_ANALYSIS) {
      return NextResponse.json({ 
        error: `Insufficient credits. Need ${CREDIT_COSTS.COMPETITOR_ANALYSIS} for Comparison.` 
      }, { status: 403 });
    }

    const aiConfig = {
      provider: aiProvider || "openrouter",
      modelName: aiModel || "nvidia/nemotron-3-nano-30b-a3b:free"
    };

    // 1. Scrape both sites in parallel
    console.log(`[Compare] Scraping ${yourUrl} and ${competitorUrl}...`);
    const [yourText, competitorText] = await Promise.all([
      scrapeWebsite(yourUrl),
      scrapeWebsite(competitorUrl)
    ]).catch(err => {
      console.error("[Scraper Error]", err);
      throw new Error("Failed to scrape one or both websites.");
    });

    if (!yourText || yourText.length < 50) {
      return NextResponse.json({ error: `Could not extract text from your URL: ${yourUrl}` }, { status: 400 });
    }
    if (!competitorText || competitorText.length < 50) {
      return NextResponse.json({ error: `Could not extract text from competitor URL: ${competitorUrl}` }, { status: 400 });
    }

    // 2. Extract structure in parallel
    console.log(`[Compare] Extracting structures...`);
    const [yourStructure, competitorStructure] = await Promise.all([
      getPageStructure(yourUrl, yourText),
      getPageStructure(competitorUrl, competitorText)
    ]);

    // 3. Compare (AI Logic)
    console.log(`[Compare] Running AI comparison...`);
    const comparison = await compareWebsites(yourStructure, competitorStructure, aiConfig as any);

    // 4. Save and Deduct Credits
    console.log(`[Compare] Persisting results...`);
    await (prisma as any).comparison.create({
      data: {
        userId: user.id,
        yourUrl,
        competitorUrl,
        yourScore: comparison.yourScore,
        competitorScore: comparison.competitorScore,
        comparisonJson: comparison as any,
        aiProvider: aiConfig.provider,
        aiModel: aiConfig.modelName,
      } as any
    });
    
    // Centralized deduction
    await deductCredits(user.email, CREDIT_COSTS.COMPETITOR_ANALYSIS);

    return NextResponse.json(comparison);

  } catch (error: any) {
    console.error("[Comparison Error]", error);
    return NextResponse.json({ error: error.message || "Internal comparison error" }, { status: 500 });
  }
}
