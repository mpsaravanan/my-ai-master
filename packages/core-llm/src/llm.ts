import { ChatOpenAI } from "@langchain/openai";
import { ChatAnthropic } from "@langchain/anthropic";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq";
import { z } from "zod";

export type LLMProvider = "openai" | "anthropic" | "gemini" | "groq";

export function createLLM(provider: LLMProvider = "openai", temperature = 0.7) {
  const apiKey = process.env[`${provider.toUpperCase()}_API_KEY`];

  switch (provider) {
    case "openai":
      return new ChatOpenAI({
        model: "gpt-4o-mini",     // cheap & good for learning
        temperature,
        apiKey,
      });

    case "groq":
      return new ChatGroq({
        model: "llama-3.3-70b-versatile",
        temperature,
        apiKey,
      });

    case "gemini":
      return new ChatGoogleGenerativeAI({
        model: "gemini-2.0-flash",
        temperature,
        apiKey,
      });

    case "anthropic":
      return new ChatAnthropic({
        model: "claude-3-5-sonnet-20241022",
        temperature,
        apiKey,
      });

    default:
      throw new Error(`Unsupported provider: ${provider}`);
  }
}

// Helper for structured output
export const structuredOutput = (schema: any) => z.object(schema);