import type { Scheme } from "@/types/scheme";
import { translateText } from "@/lib/translate";

export async function translateSchemeSummary(scheme: Scheme, language: string): Promise<Pick<Scheme, "name" | "summary" | "description">> {
  const [name, summary, description] = await Promise.all([
    translateText(scheme.name, language),
    translateText(scheme.summary, language),
    translateText(scheme.description, language)
  ]);
  return { name, summary, description };
}
