import type { RawScheme, Scheme } from "@/types/scheme";
import { sampleSchemes } from "@/config/sampleSchemes";
import { type SchemeAdapter } from "./SchemeAdapter";

export class PmKisanAdapter implements SchemeAdapter {
  source = "PM-KISAN";

  async fetch(): Promise<RawScheme[]> {
    return [{ name: "PM-KISAN Samman Nidhi" }];
  }

  normalise(): Scheme {
    return sampleSchemes[0];
  }
}
