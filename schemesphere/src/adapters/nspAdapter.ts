import axios from "axios";
import type { RawScheme, Scheme } from "@/types/scheme";
import { slugify, text, type SchemeAdapter } from "./SchemeAdapter";

export class NspAdapter implements SchemeAdapter {
  source = "National Scholarship Portal";

  async fetch(): Promise<RawScheme[]> {
    const response = await axios.get("https://scholarships.gov.in", { timeout: 10000 });
    const cheerio = await import("cheerio");
    const $ = cheerio.load(response.data as string);
    const rows: RawScheme[] = [];
    $("a").each((_, element) => {
      const label = $(element).text().trim();
      const href = $(element).attr("href");
      if (label.toLowerCase().includes("scholarship")) rows.push({ name: label, url: href });
    });
    return rows.slice(0, 25);
  }

  normalise(raw: RawScheme): Scheme {
    const name = text(raw, ["name"], "National scholarship");
    const url = text(raw, ["url"], "https://scholarships.gov.in");
    return {
      id: `nsp-${slugify(name)}`,
      slug: slugify(name),
      name,
      description: `${name} is a scholarship listing available through the National Scholarship Portal.`,
      summary: "Scholarship support for eligible students through NSP.",
      benefits: ["Scholarship amount as per scheme rules", "Direct benefit transfer", "Institution verification"],
      eligibilityCriteria: { occupation: ["student"] },
      requiredDocuments: ["Aadhaar card", "Income certificate", "Marksheets", "Bank account details"],
      applicationProcess: ["Register on NSP", "Select the scholarship", "Upload documents", "Submit for verification"],
      deadline: null,
      benefitAmount: null,
      schemeType: "CENTRAL",
      category: "Education",
      state: null,
      gender: null,
      minAge: 10,
      maxAge: null,
      minIncome: null,
      maxIncome: null,
      casteCategories: [],
      source: this.source,
      sourceUrl: url.startsWith("http") ? url : "https://scholarships.gov.in",
      officialLink: "https://scholarships.gov.in",
      verified: true,
      active: true,
      lastSynced: new Date().toISOString(),
      tags: ["scholarship", "education", "nsp"]
    };
  }
}
