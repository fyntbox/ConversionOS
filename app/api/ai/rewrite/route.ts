import { NextResponse } from "next/server";
import { rewriteCopy } from "@/ai/chains/rewrite.chain";
import { CREDIT_COSTS, deductCredits, getOrCreateTestUser } from "@/lib/credits";

export async function POST(req: Request) {
  try {
    const { context, currentCopy } = await req.json();

    if (!context || !currentCopy) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const user = await getOrCreateTestUser();

    // Pre-check credits
    if (user.credits < CREDIT_COSTS.REWRITE) {
      return NextResponse.json({ 
        error: `Insufficient credits. Need ${CREDIT_COSTS.REWRITE} for Rewrite.` 
      }, { status: 403 });
    }

    const result = await rewriteCopy(context, currentCopy);

    // Deduct credit
    await deductCredits(user.email, CREDIT_COSTS.REWRITE);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Rewrite error:", error);
    return NextResponse.json(
      { error: "Failed to rewrite copy" },
      { status: 500 }
    );
  }
}
