import type { Scheme } from "@/types/scheme";

export type RagContext = {
  query: string;
  context: string;
};

export function buildSchemeContext(query: string, schemes: Scheme[]): RagContext {
  const context = schemes
    .slice(0, 8)
    .map((scheme) => `${scheme.name}: ${scheme.summary}. Eligibility: ${JSON.stringify(scheme.eligibilityCriteria)}. Link: ${scheme.officialLink}`)
    .join("\n");
  return { query, context };
}

export function lastTurns<T>(history: T[], windowSize = 10): T[] {
  return history.slice(Math.max(0, history.length - windowSize));
}
