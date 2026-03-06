import { NextResponse } from "next/server";
import { rewriteCopy } from "@/ai/chains/rewrite.chain";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { context, currentCopy } = await req.json();

    if (!context || !currentCopy) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Pre-check credits
    const activeUser = (await prisma.user.findFirst({ where: { email: "founder@conversionos.com" }})) as any;
    if (activeUser && activeUser.credits < 1) {
      return NextResponse.json({ error: "Insufficient credits (need 1 for rewrite)." }, { status: 403 });
    }

    const result = await rewriteCopy(context, currentCopy);

    // Deduct 1 credit for rewrite
    try {
      await prisma.user.updateMany({
        where: { email: "founder@conversionos.com" }, // Using mock user as seen in scan/route.ts
        data: {
          credits: {
            decrement: 1
          }
        } as any
      });
    } catch (e) {
      console.error("Failed to deduct credit:", e);
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Rewrite error:", error);
    return NextResponse.json(
      { error: "Failed to rewrite copy" },
      { status: 500 }
    );
  }
}
