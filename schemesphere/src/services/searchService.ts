import type { Scheme, SchemeSearchResult } from "@/types/scheme";

export function searchSchemesLocally(query: string, schemes: Scheme[]): SchemeSearchResult[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return schemes.map((scheme) => ({ ...scheme, score: 70 }));
  return schemes
    .map((scheme) => {
      const haystack = [scheme.name, scheme.summary, scheme.description, scheme.category, scheme.state ?? "", ...scheme.tags].join(" ").toLowerCase();
      const hits = terms.filter((term) => haystack.includes(term)).length;
      const score = Math.round((hits / terms.length) * 100);
      return { ...scheme, score, reason: hits > 0 ? "Matched your search terms and scheme tags." : "Semantic fallback candidate." };
    })
    .filter((scheme) => (scheme.score ?? 0) > 0)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}

export function searchSuggestions(query: string, schemes: Scheme[]): string[] {
  const lower = query.toLowerCase();
  return schemes
    .filter((scheme) => scheme.name.toLowerCase().includes(lower) || scheme.tags.some((tag) => tag.includes(lower)))
    .slice(0, 6)
    .map((scheme) => scheme.name);
}
