import { ChatOpenAI } from "@langchain/openai";
import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { PromptTemplate } from "@langchain/core/prompts";
import { StructuredPageContentSchema } from "../parsers/json.parser";
import { structurePromptText } from "../prompts/structure.prompt";

const parser = StructuredOutputParser.fromZodSchema(StructuredPageContentSchema);

const promptTemplate = new PromptTemplate({
  template: structurePromptText,
  inputVariables: ["url", "pageText"],
  partialVariables: { format_instructions: parser.getFormatInstructions() },
});

export async function getPageStructure(url: string, pageText: string) {
  const model = new ChatOpenAI({
    modelName: "nvidia/nemotron-3-nano-30b-a3b:free-mini", // fast and cheap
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
    pageText,
  });
}
