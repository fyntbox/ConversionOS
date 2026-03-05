import { ChatOpenAI } from "@langchain/openai";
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

export async function extractQuickWins(url: string, structuredContent: StructuredPageContent) {
  const model = new ChatOpenAI({
    modelName: "openai/gpt-4o-mini", // fast mapping model
    temperature: 0.1,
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
