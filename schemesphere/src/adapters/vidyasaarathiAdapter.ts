import type { RawScheme, Scheme } from "@/types/scheme";
import { slugify, text, type SchemeAdapter } from "./SchemeAdapter";

export class VidyasaarathiAdapter implements SchemeAdapter {
  source = "Vidyasaarathi";

  async fetch(): Promise<RawScheme[]> {
    return [{ name: "Vidyasaarathi Corporate Scholarship", sponsor: "Corporate CSR", url: "https://www.vidyasaarathi.co.in" }];
  }

  normalise(raw: RawScheme): Scheme {
    const name = text(raw, ["name"], "Vidyasaarathi Scholarship");
    return {
      id: `vidyasaarathi-${slugify(name)}`,
      slug: slugify(name),
      name,
      description: `${name} is a corporate-funded scholarship opportunity on Vidyasaarathi.`,
      summary: "CSR scholarship for eligible students.",
      benefits: ["Course fee support", "Corporate-funded assistance", "Online application tracking"],
      eligibilityCriteria: { occupation: ["student"], income: "Income ceiling varies by sponsor" },
      requiredDocuments: ["Photo", "Identity proof", "Income proof", "Admission proof", "Marksheets"],
      applicationProcess: ["Register on Vidyasaarathi", "Choose sponsor scholarship", "Complete profile", "Submit documents"],
      deadline: null,
      benefitAmount: 30000,
      schemeType: "CORPORATE_CSR",
      category: "Education",
      state: null,
      gender: null,
      minAge: 14,
      maxAge: 35,
      minIncome: null,
      maxIncome: 800000,
      casteCategories: [],
      source: this.source,
      sourceUrl: "https://www.vidyasaarathi.co.in",
      officialLink: "https://www.vidyasaarathi.co.in",
      verified: false,
      active: true,
      lastSynced: new Date().toISOString(),
      tags: ["csr", "scholarship", "private"]
    };
  }
}
