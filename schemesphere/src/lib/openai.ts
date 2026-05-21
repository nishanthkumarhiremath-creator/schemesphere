import OpenAI from "openai";

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "missing-openai-key"
});

export const openaiModels = {
  chat: process.env.OPENAI_CHAT_MODEL || "gpt-4o",
  guard: process.env.OPENAI_GUARD_MODEL || "gpt-3.5-turbo",
  embedding: process.env.OPENAI_EMBEDDING_MODEL || "text-embedding-3-small"
};

export function hasOpenAiKey(): boolean {
  return Boolean(process.env.OPENAI_API_KEY);
}
