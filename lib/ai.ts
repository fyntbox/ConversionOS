import { ChatOpenAI } from "@langchain/openai";
import { ChatOllama } from "@langchain/ollama";

export interface AIConfig {
  provider: "openrouter" | "ollama";
  modelName: string;
}

export type ModelType = "openrouter" | "ollama";

export function getModel(type: ModelType = "openrouter", options: { modelName?: string, temperature?: number } = {}) {
  const modelName = options.modelName || (type === "ollama" ? "mistral" : "nvidia/nemotron-3-nano-30b-a3b:free");
  const temperature = options.temperature ?? 0.2;

  if (type === "ollama") {
    return new ChatOllama({
      model: modelName,
      temperature: temperature,
      baseUrl: process.env.OLLAMA_BASE_URL || "http://localhost:11434",
    });
  }

  return new ChatOpenAI({
    modelName: modelName,
    temperature: temperature,
    apiKey: process.env.OPENROUTER_API_KEY,
    configuration: {
      baseURL: "https://openrouter.ai/api/v1",
      defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "ConversionOS",
      },
    },
  });
}
