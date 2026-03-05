import { AIConfig, getModel } from "@/lib/ai";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { PromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";
import { QuickWinSchema } from "../parsers/json.parser";
import { quickwinsPromptText } from "../prompts/quickwins.prompt";
import { StructuredPageContent } from "@/types/ai.types";

const parser = StructuredOutputParser.fromZodSchema(z.array(QuickWinSchema));

const promptTemplate = new PromptTemplate({
  template: quickwinsPromptText,
  inputVariables: ["url", "structuredContent"],
  partialVariables: { format_instructions: parser.getFormatInstructions() },
});

export async function extractQuickWins(url: string, structuredContent: StructuredPageContent, config?: AIConfig) {
  const model = getModel(config?.provider || "openrouter", {
    modelName: config?.modelName,
    temperature: 0.1
  });

  const chain = promptTemplate.pipe(model).pipe(parser);
  
  return await chain.invoke({
    url,
    structuredContent: JSON.stringify(structuredContent, null, 2),
  });
}
