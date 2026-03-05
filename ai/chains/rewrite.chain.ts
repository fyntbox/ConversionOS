import { getModel } from "@/lib/ai";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { PromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";
import { rewritePromptText } from "../prompts/rewrite.prompt";

const rewriteSchema = z.object({
  options: z.array(z.string()).min(1),
});

const parser = StructuredOutputParser.fromZodSchema(rewriteSchema);

const promptTemplate = new PromptTemplate({
  template: rewritePromptText,
  inputVariables: ["context", "currentCopy"],
  partialVariables: { format_instructions: parser.getFormatInstructions() },
});

export async function rewriteCopy(context: string, currentCopy: string) {
  const model = getModel("openrouter", {
    modelName: "nvidia/nemotron-3-nano-30b-a3b:free",
    temperature: 0.7
  });

  const chain = promptTemplate.pipe(model).pipe(parser);
  
  return await chain.invoke({
    context,
    currentCopy,
  });
}
