import { analyseSchemeClaim } from "../src/services/scamDetectorService";

describe("scamDetectorService", () => {
  it("marks known verified scheme claims as verified", () => {
    expect(analyseSchemeClaim("PM-KISAN Samman Nidhi https://pmkisan.gov.in").verdict).toBe("Verified");
  });

  it("flags suspicious payment pressure", () => {
    expect(analyseSchemeClaim("Guaranteed approval. Pay registration fee on UPI and send money now.").verdict).toBe("Likely Scam");
  });
});
