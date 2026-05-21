import { test, expect } from "@playwright/test";
import { allSeedSchemes } from "../src/config/sampleSchemes";
import { findEligibleSchemes } from "../src/services/eligibilityService";

test("eligibility questionnaire reaches results", async () => {
  const results = findEligibleSchemes(
    {
      age: 19,
      income: "2.5-5l",
      casteCategory: "OBC",
      gender: "Female",
      education: "graduate",
      occupation: "student",
      state: "Karnataka"
    },
    allSeedSchemes
  );
  expect(results.length).toBeGreaterThan(0);
  expect(results[0]?.score).toBeGreaterThan(40);
});
