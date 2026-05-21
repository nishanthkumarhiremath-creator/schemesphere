import { allSeedSchemes } from "../src/config/sampleSchemes";
import { calculateEligibilityScore, findEligibleSchemes } from "../src/services/eligibilityService";

describe("eligibilityService", () => {
  it("scores a matching farmer profile highly for PM-KISAN", () => {
    const score = calculateEligibilityScore({ age: 35, occupation: "farmer", aadhaarLinked: true }, allSeedSchemes[0]);
    expect(score.score).toBeGreaterThanOrEqual(80);
  });

  it("returns ranked matches", () => {
    const results = findEligibleSchemes({ age: 19, gender: "Female", occupation: "student", state: "Karnataka", casteCategory: "OBC", income: "2.5-5l" }, allSeedSchemes);
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]?.score).toBeGreaterThanOrEqual(results[1]?.score ?? 0);
  });
});
