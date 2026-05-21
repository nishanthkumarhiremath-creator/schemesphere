import type { SchemeSearchResult, Scheme } from "@/types/scheme";
import type { EligibilityProfile } from "@/types/user";
import { findEligibleSchemes } from "./eligibilityService";

export function recommendSchemes(profile: EligibilityProfile, schemes: Scheme[], bookmarkedCategories: string[] = []): SchemeSearchResult[] {
  return findEligibleSchemes(profile, schemes).map((scheme) => {
    const categoryBoost = bookmarkedCategories.includes(scheme.category) ? 8 : 0;
    const deadlineBoost = scheme.deadline ? 4 : 0;
    const score = Math.min(100, (scheme.score ?? 0) + categoryBoost + deadlineBoost);
    return { ...scheme, score, reason: `${scheme.reason ?? "Good profile fit"}${categoryBoost ? "; similar to your saved schemes" : ""}` };
  });
}
