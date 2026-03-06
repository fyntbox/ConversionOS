import { NextResponse } from "next/server";
import { getOrCreateTestUser } from "@/lib/credits";

export async function GET() {
  try {
    const user = await getOrCreateTestUser();
    
    return NextResponse.json({
      credits: user.credits,
      totalCredits: 200, // Hardcoded for free plan for now
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
