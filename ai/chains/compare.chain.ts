import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { PromptTemplate } from "@langchain/core/prompts";
import { ComparisonSchema } from "../parsers/json.parser";
import { comparePromptText } from "../prompts/compare.prompt";
import { getModel, AIConfig } from "@/lib/ai";
import { StructuredPageContent } from "@/types/ai.types";

const parser = StructuredOutputParser.fromZodSchema(ComparisonSchema);

const promptTemplate = new PromptTemplate({
  template: comparePromptText,
  inputVariables: ["yourContent", "competitorContent"],
  partialVariables: { format_instructions: parser.getFormatInstructions() },
});

export async function compareWebsites(
  yourContent: StructuredPageContent,
  competitorContent: StructuredPageContent,
  config?: AIConfig
) {
  const model = getModel(config?.provider || "openrouter", {
    modelName: config?.modelName || "nvidia/nemotron-3-nano-30b-a3b:free",
    temperature: 0.1,
  });

  const chain = promptTemplate.pipe(model).pipe(parser);

  return await chain.invoke({
    yourContent: JSON.stringify(yourContent, null, 2),
    competitorContent: JSON.stringify(competitorContent, null, 2),
  });
}
