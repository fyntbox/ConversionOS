import { prisma } from "./prisma";

export const CREDIT_COSTS = {
  SCAN: 10,
  COMPETITOR_ANALYSIS: 10,
  UX_AUDIT: 10,
  REWRITE: 1,
};

/**
 * Centered logic for any AI-related credit deduction
 */
export async function deductCredits(email: string, cost: number) {
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user || user.credits < cost) {
    throw new Error(`Insufficient credits. Required: ${cost}, Current: ${user?.credits || 0}`);
  }

  return await prisma.user.update({
    where: { email },
    data: { 
      credits: { 
        decrement: cost 
      } 
    }
  });
}

/**
 * Helper to ensure a user exists for testing purposes (hardcoded founder account)
 */
export async function getOrCreateTestUser() {
  const email = "founder@conversionos.com";
  let user = await prisma.user.findUnique({ where: { email } });
  
  if (!user) {
    user = await prisma.user.create({
      data: {
        email,
        name: "Test Founder",
        credits: 200, // Starting credits
      }
    });
  }
  
  return user;
}
