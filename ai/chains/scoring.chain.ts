import { ChatOpenAI } from "@langchain/openai";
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

export async function scoreContent(url: string, structuredContent: StructuredPageContent) {
  const model = new ChatOpenAI({
    modelName: "openai/gpt-4o", // use better model for scoring accuracy
    temperature: 0,
    apiKey: process.env.OPENROUTER_API_KEY,
    configuration: {
      baseURL: "https://openrouter.ai/api/v1",
      defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "ConversionOS",
      },
    },
  });

  const chain = promptTemplate.pipe(model).pipe(parser);
  
  return await chain.invoke({
    url,
    structuredContent: JSON.stringify(structuredContent, null, 2),
  });
}
