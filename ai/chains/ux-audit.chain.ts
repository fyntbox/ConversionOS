import { getModel, AIConfig } from "@/lib/ai";
import { uxAuditPrompt } from "../prompts/ux-audit.prompt";
import { PromptTemplate } from "@langchain/core/prompts";
import { UxAuditReport } from "@/types/ux-audit.types";

export async function runUxAudit(
  url: string,
  pageText: string,
  config?: AIConfig
): Promise<UxAuditReport> {
  const model = getModel(config?.provider, { modelName: config?.modelName });
  
  const prompt = PromptTemplate.fromTemplate(uxAuditPrompt);
  const chain = prompt.pipe(model);

  console.log(`[AI] Running UX Audit for ${url}...`);

  try {
    const response = await chain.invoke({
      pageText: pageText.substring(0, 15000), // Standard limit to avoid context overflow
    });

    const content = typeof response === "string" ? response : (response as any).content;
    const cleaned = content.replace(/```json|```/g, "").trim();
    
    return JSON.parse(cleaned);
  } catch (error) {
    console.error(`[UxAudit Chain Error]:`, error);
    throw new Error("AI failed to generate UX Audit report.");
  }
}
