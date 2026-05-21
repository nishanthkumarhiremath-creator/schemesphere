import type { Scheme } from "@/types/scheme";
import type { EligibilityProfile } from "@/types/user";
import { findEligibleSchemes } from "./eligibilityService";

export type NotificationDraft = {
  title: string;
  body: string;
  type: "NEW_MATCH" | "DEADLINE" | "BROADCAST";
  schemeSlug?: string;
};

export function buildMatchNotifications(profile: EligibilityProfile, schemes: Scheme[]): NotificationDraft[] {
  return findEligibleSchemes(profile, schemes)
    .slice(0, 5)
    .map((scheme) => ({
      title: `New match: ${scheme.name}`,
      body: `${scheme.summary} Match score: ${scheme.score ?? 0}%.`,
      type: "NEW_MATCH",
      schemeSlug: scheme.slug
    }));
}
