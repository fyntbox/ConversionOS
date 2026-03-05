import { AIConfig, getModel } from "@/lib/ai";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { PromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";
import { IssueSchema } from "../parsers/json.parser";
import { issuesPromptText } from "../prompts/issues.prompt";
import { StructuredPageContent } from "@/types/ai.types";

const parser = StructuredOutputParser.fromZodSchema(z.array(IssueSchema));

const promptTemplate = new PromptTemplate({
  template: issuesPromptText,
  inputVariables: ["url", "structuredContent"],
  partialVariables: { format_instructions: parser.getFormatInstructions() },
});

export async function extractIssues(url: string, structuredContent: StructuredPageContent, config?: AIConfig) {
  const model = getModel(config?.provider || "openrouter", {
    modelName: config?.modelName,
    temperature: 0.2
  });

  const chain = promptTemplate.pipe(model).pipe(parser);
  
  return await chain.invoke({
    url,
    structuredContent: JSON.stringify(structuredContent, null, 2),
  });
}
