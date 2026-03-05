import { AIConfig, getModel } from "@/lib/ai";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { PromptTemplate } from "@langchain/core/prompts";
import { ScoringResultSchema } from "../parsers/json.parser";
import { scoringPromptText } from "../prompts/scoring.prompt";
import { StructuredPageContent } from "@/types/ai.types";

const parser = StructuredOutputParser.fromZodSchema(ScoringResultSchema);

const promptTemplate = new PromptTemplate({
  template: scoringPromptText,
  inputVariables: ["url", "structuredContent"],
  partialVariables: { format_instructions: parser.getFormatInstructions() },
});

export async function scoreContent(url: string, structuredContent: StructuredPageContent, config?: AIConfig) {
  const model = getModel(config?.provider || "openrouter", {
    modelName: config?.modelName,
    temperature: 0
  });

  const chain = promptTemplate.pipe(model).pipe(parser);
  
  return await chain.invoke({
    url,
    structuredContent: JSON.stringify(structuredContent, null, 2),
  });
}
