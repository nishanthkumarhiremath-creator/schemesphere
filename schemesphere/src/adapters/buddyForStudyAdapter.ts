import type { RawScheme, Scheme } from "@/types/scheme";
import { slugify, text, type SchemeAdapter } from "./SchemeAdapter";

export class BuddyForStudyAdapter implements SchemeAdapter {
  source = "Buddy4Study";

  async fetch(): Promise<RawScheme[]> {
    return [
      { name: "Buddy4Study Merit Scholarship", url: "https://www.buddy4study.com", amount: 25000 },
      { name: "Private Girl Child Education Scholarship", url: "https://www.buddy4study.com", amount: 30000 }
    ];
  }

  normalise(raw: RawScheme): Scheme {
    const name = text(raw, ["name"], "Private scholarship");
    return {
      id: `buddy4study-${slugify(name)}`,
      slug: slugify(name),
      name,
      description: `${name} is a private scholarship opportunity for eligible students.`,
      summary: "Private scholarship support for eligible learners.",
      benefits: [`Up to Rs ${Number(raw.amount ?? 20000).toLocaleString("en-IN")}`, "Online application support"],
      eligibilityCriteria: { occupation: ["student"] },
      requiredDocuments: ["Marksheets", "Income proof", "Identity proof", "Bank details"],
      applicationProcess: ["Open Buddy4Study listing", "Create account", "Upload required documents", "Submit application"],
      deadline: null,
      benefitAmount: typeof raw.amount === "number" ? raw.amount : 20000,
      schemeType: "PRIVATE",
      category: "Education",
      state: null,
      gender: null,
      minAge: 10,
      maxAge: 35,
      minIncome: null,
      maxIncome: 800000,
      casteCategories: [],
      source: this.source,
      sourceUrl: text(raw, ["url"], "https://www.buddy4study.com"),
      officialLink: text(raw, ["url"], "https://www.buddy4study.com"),
      verified: false,
      active: true,
      lastSynced: new Date().toISOString(),
      tags: ["private", "scholarship", "education"]
    };
  }
}
