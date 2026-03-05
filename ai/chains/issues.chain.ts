import { ChatOpenAI } from "@langchain/openai";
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

export async function extractIssues(url: string, structuredContent: StructuredPageContent) {
  const model = new ChatOpenAI({
    modelName: "openai/gpt-4o", // Must be strong model for logical reasoning
    temperature: 0.2, // bit of creativity in copywriting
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
