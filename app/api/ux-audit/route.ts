import { NextRequest, NextResponse } from "next/server";
import { scrapeWebsite } from "@/lib/scraper";
import { runUxAudit } from "@/ai/chains/ux-audit.chain";
import { prisma } from "@/lib/prisma";
import { UxAuditReport } from "@/types/ux-audit.types";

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

    // Pre-check credits
    const activeUser = (await prisma.user.findFirst({ where: { email: "founder@conversionos.com" }})) as any;
    if (activeUser && activeUser.credits < 10) {
      return NextResponse.json({ error: "Insufficient credits (need 10 for UX Audit)." }, { status: 403 });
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

    // 3. Store in Database
    console.log(`[UX Audit] AI tasks complete. Persisting results...`);

    // Fetch user (simplifying for internal test like existing scan API)
    let user = await prisma.user.findFirst({ where: { email: "founder@conversionos.com" }});
    
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: "founder@conversionos.com",
          name: "Test Founder",
          credits: 200,
        } as any
      });
    }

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

    // Deduct credits for UX audit
    await prisma.user.update({
      where: { id: user.id },
      data: { credits: { decrement: 10 } } as any
    });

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
