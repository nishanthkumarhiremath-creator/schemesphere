import { allSeedSchemes } from "@/config/sampleSchemes";
import { SchemeGrid } from "@/components/schemes/SchemeGrid";

export function RecommendationsList() {
  return <SchemeGrid schemes={allSeedSchemes.slice(0, 6).map((scheme) => ({ ...scheme, score: 86, reason: "Recommended from your saved profile." }))} />;
}
