import { NextRequest, NextResponse } from "next/server";
import { scrapeWebsite } from "@/lib/scraper";
import { runUxAudit } from "@/ai/chains/ux-audit.chain";
import { prisma } from "@/lib/prisma";
import { UxAuditReport } from "@/types/ux-audit.types";
import { CREDIT_COSTS, deductCredits, getOrCreateTestUser } from "@/lib/credits";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url, pageType, targetAudience, primaryGoal, deviceFocus, aiProvider, aiModel } = body;

    const aiConfig = {
      provider: aiProvider || "openrouter",
      modelName: aiModel || "nvidia/nemotron-3-nano-30b-a3b:free"
    };

    // Verify URL
    if (!url) return NextResponse.json({ error: "URL is required" }, { status: 400 });

    const user = await getOrCreateTestUser();

    // Pre-check credits
    if (user.credits < CREDIT_COSTS.UX_AUDIT) {
      return NextResponse.json({ 
        error: `Insufficient credits. Need ${CREDIT_COSTS.UX_AUDIT} for UX Audit.` 
      }, { status: 403 });
    }

    // 1. Scrape Text
    console.log(`[UX Audit] Scrape initiating for ${url}...`);
    const pageText = await scrapeWebsite(url);
    if (!pageText || pageText.length < 50) {
      return NextResponse.json({ error: "Could not extract enough text from the page." }, { status: 400 });
    }

    // 2. Run UX Audit Chain
    console.log(`[UX Audit] AI: Analyzing UX for ${url}...`);
    const auditReport = await runUxAudit(url, pageText, aiConfig as any);

    // 3. Store and Deduct
    console.log(`[UX Audit] AI tasks complete. Persisting results...`);

    // Create UX Audit record
    const uxAudit = await prisma.uxAudit.create({
      data: {
        userId: user.id,
        url,
        pageType,
        targetAudience,
        primaryGoal,
        deviceFocus,
        uxScore: auditReport.ux_score,
        heuristicsScore: auditReport.heuristics_score,
        accessibilityScore: auditReport.accessibility_score,
        hierarchyScore: auditReport.hierarchy_score,
        auditJson: auditReport as any,
        aiProvider: aiConfig.provider,
        aiModel: aiConfig.modelName,
      } as any
    });

    // Centralized deduction
    await deductCredits(user.email, CREDIT_COSTS.UX_AUDIT);

    console.log(`[UX Audit] Completed for ${url}. AuditID: ${uxAudit.id}`);
    
    return NextResponse.json({
      auditId: uxAudit.id,
      report: auditReport
    });
    
  } catch (error: any) {
    console.error("[UX Audit Error]", error);
    return NextResponse.json({ error: error.message || "Internal UX audit error" }, { status: 500 });
  }
}
