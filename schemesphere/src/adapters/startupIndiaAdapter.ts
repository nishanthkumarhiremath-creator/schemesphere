import type { RawScheme, Scheme } from "@/types/scheme";
import { slugify, text, type SchemeAdapter } from "./SchemeAdapter";

export class StartupIndiaAdapter implements SchemeAdapter {
  source = "Startup India";

  async fetch(): Promise<RawScheme[]> {
    return [{ name: "Startup India Seed Fund Scheme", url: "https://www.startupindia.gov.in" }];
  }

  normalise(raw: RawScheme): Scheme {
    const name = text(raw, ["name"], "Startup India Scheme");
    return {
      id: `startupindia-${slugify(name)}`,
      slug: slugify(name),
      name,
      description: `${name} supports eligible DPIIT-recognised startups through incubation and funding assistance.`,
      summary: "Startup funding and incubation support for eligible ventures.",
      benefits: ["Prototype and market entry support", "Incubator-led funding", "Mentorship and validation support"],
      eligibilityCriteria: { occupation: ["entrepreneur"], age: "DPIIT-recognised startups within prescribed age" },
      requiredDocuments: ["DPIIT recognition", "Pitch deck", "Company registration", "Financial statements"],
      applicationProcess: ["Register on Startup India", "Apply through selected incubator", "Pitch to evaluation committee", "Receive grant if approved"],
      deadline: null,
      benefitAmount: 5000000,
      schemeType: "CENTRAL",
      category: "Startup & Business",
      state: null,
      gender: null,
      minAge: 18,
      maxAge: null,
      minIncome: null,
      maxIncome: null,
      casteCategories: [],
      source: this.source,
      sourceUrl: "https://www.startupindia.gov.in",
      officialLink: "https://www.startupindia.gov.in/content/sih/en/startup-scheme.html",
      verified: true,
      active: true,
      lastSynced: new Date().toISOString(),
      tags: ["startup", "dpiit", "grant", "incubation"]
    };
  }
}
