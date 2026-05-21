import type { Scheme, SchemeSearchResult } from "@/types/scheme";
import type { EligibilityProfile } from "@/types/user";

const incomeUpperBound: Record<string, number> = {
  "below-1l": 100000,
  "1-2.5l": 250000,
  "2.5-5l": 500000,
  "5-8l": 800000,
  "above-8l": 1200000
};

function profileIncome(profile: EligibilityProfile): number | null {
  return profile.income ? incomeUpperBound[profile.income] ?? null : null;
}

export function calculateEligibilityScore(profile: EligibilityProfile, scheme: Scheme): { score: number; reason: string } {
  let total = 0;
  let matched = 0;
  const reasons: string[] = [];

  const checks: boolean[] = [];
  if (scheme.minAge !== null || scheme.maxAge !== null) {
    total += 1;
    const age = profile.age;
    const ok = age === undefined || ((scheme.minAge === null || age >= scheme.minAge) && (scheme.maxAge === null || age <= scheme.maxAge));
    checks.push(ok);
    if (ok) matched += 1;
  }

  if (scheme.maxIncome !== null) {
    total += 1;
    const income = profileIncome(profile);
    const ok = income === null || income <= scheme.maxIncome;
    checks.push(ok);
    if (ok) matched += 1;
  }

  if (scheme.casteCategories.length > 0) {
    total += 1;
    const ok = Boolean(profile.casteCategory && scheme.casteCategories.includes(profile.casteCategory));
    checks.push(ok);
    if (ok) matched += 1;
  }

  if (scheme.gender) {
    total += 1;
    const ok = !profile.gender || scheme.gender.toLowerCase() === profile.gender.toLowerCase();
    checks.push(ok);
    if (ok) matched += 1;
  }

  if (scheme.state) {
    total += 1;
    const ok = !profile.state || scheme.state.toLowerCase() === profile.state.toLowerCase();
    checks.push(ok);
    if (ok) matched += 1;
  }

  const occupations = scheme.eligibilityCriteria.occupation ?? [];
  if (occupations.length > 0) {
    total += 1;
    const ok = Boolean(profile.occupation && occupations.map((item) => item.toLowerCase()).includes(profile.occupation.toLowerCase()));
    checks.push(ok);
    if (ok) matched += 1;
  }

  if (total === 0) return { score: 72, reason: "General scheme with broad eligibility." };
  const hardScore = Math.round((matched / total) * 100);
  if (scheme.benefitAmount && scheme.benefitAmount > 100000) reasons.push("high-value benefit");
  if (scheme.deadline) reasons.push("has an active deadline");
  if (checks.every(Boolean)) reasons.push("profile matches all known hard criteria");
  if (profile.state && scheme.state === profile.state) reasons.push(`available in ${profile.state}`);
  return {
    score: Math.max(0, Math.min(100, hardScore)),
    reason: reasons.length > 0 ? reasons.join(", ") : `${matched} of ${total} eligibility signals match.`
  };
}

export function findEligibleSchemes(profile: EligibilityProfile, schemes: Scheme[]): SchemeSearchResult[] {
  return schemes
    .map((scheme) => {
      const result = calculateEligibilityScore(profile, scheme);
      const urgency = scheme.deadline ? 5 : 0;
      const benefitBoost = scheme.benefitAmount ? Math.min(10, Math.floor(scheme.benefitAmount / 100000)) : 0;
      return { ...scheme, score: Math.min(100, result.score + urgency + benefitBoost), reason: result.reason };
    })
    .filter((scheme) => (scheme.score ?? 0) >= 45)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}
