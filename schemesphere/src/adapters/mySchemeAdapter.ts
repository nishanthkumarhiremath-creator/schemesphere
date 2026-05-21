import axios from "axios";
import type { RawScheme, Scheme } from "@/types/scheme";
import { slugify, stringList, text, type SchemeAdapter } from "./SchemeAdapter";

export class MySchemeAdapter implements SchemeAdapter {
  source = "MyScheme";

  async fetch(): Promise<RawScheme[]> {
    const base = process.env.MYSCHEME_API_BASE || "https://api.myscheme.gov.in/search/v4";
    const response = await axios.get(`${base}/schemes`, {
      params: { keyword: "", lang: "en" },
      headers: process.env.MYSCHEME_API_KEY ? { "x-api-key": process.env.MYSCHEME_API_KEY } : undefined,
      timeout: 10000
    });
    const data = response.data as { data?: { hits?: RawScheme[] }; schemes?: RawScheme[] };
    return data.data?.hits ?? data.schemes ?? [];
  }

  normalise(raw: RawScheme): Scheme {
    const name = text(raw, ["schemeName", "name", "title"], "Untitled MyScheme scheme");
    const sourceUrl = text(raw, ["schemeUrl", "url", "sourceUrl"], "https://www.myscheme.gov.in");
    return {
      id: `myscheme-${slugify(name)}`,
      slug: slugify(name),
      name,
      description: text(raw, ["briefDescription", "description", "details"], `${name} listed on MyScheme.`),
      summary: text(raw, ["summary", "briefDescription"], `${name} is available through MyScheme.`),
      benefits: stringList(raw, ["benefits", "benefit"], ["Benefit details are available on the official page."]),
      eligibilityCriteria: { state: text(raw, ["state"], "") || undefined },
      requiredDocuments: stringList(raw, ["documents", "requiredDocuments"], ["Aadhaar card", "Bank details"]),
      applicationProcess: stringList(raw, ["applicationProcess", "howToApply"], ["Open the official page", "Follow the application instructions"]),
      deadline: null,
      benefitAmount: null,
      schemeType: text(raw, ["level"], "CENTRAL").toLowerCase().includes("state") ? "STATE" : "CENTRAL",
      category: text(raw, ["category", "schemeCategory"], "General"),
      state: text(raw, ["state"], "") || null,
      gender: null,
      minAge: null,
      maxAge: null,
      minIncome: null,
      maxIncome: null,
      casteCategories: stringList(raw, ["caste", "casteCategories"], []),
      source: this.source,
      sourceUrl,
      officialLink: sourceUrl,
      verified: sourceUrl.includes(".gov.in") || sourceUrl.includes("myscheme.gov.in"),
      active: true,
      lastSynced: new Date().toISOString(),
      tags: stringList(raw, ["tags", "keywords"], ["government", "myscheme"])
    };
  }
}
