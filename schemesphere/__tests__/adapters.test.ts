import { MySchemeAdapter } from "../src/adapters/mySchemeAdapter";
import { NspAdapter } from "../src/adapters/nspAdapter";
import { BuddyForStudyAdapter } from "../src/adapters/buddyForStudyAdapter";
import { VidyasaarathiAdapter } from "../src/adapters/vidyasaarathiAdapter";
import { StartupIndiaAdapter } from "../src/adapters/startupIndiaAdapter";

describe("adapter normalise", () => {
  it.each([
    new MySchemeAdapter(),
    new NspAdapter(),
    new BuddyForStudyAdapter(),
    new VidyasaarathiAdapter(),
    new StartupIndiaAdapter()
  ])("normalises %s into a Scheme", (adapter) => {
    const scheme = adapter.normalise({ name: "Adapter Test Scheme", url: "https://example.gov.in" });
    expect(scheme.slug).toBe("adapter-test-scheme");
    expect(scheme.officialLink).toBeTruthy();
  });
});
