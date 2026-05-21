import { test, expect } from "@playwright/test";
import { allSeedSchemes } from "../src/config/sampleSchemes";
import { searchSchemesLocally } from "../src/services/searchService";

test("search flow shows scheme results", async () => {
  const results = searchSchemesLocally("farmer subsidy", allSeedSchemes);
  expect(results.some((scheme) => scheme.name === "PM-KISAN Samman Nidhi")).toBeTruthy();
});
