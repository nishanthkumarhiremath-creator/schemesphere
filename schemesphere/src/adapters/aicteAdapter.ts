import type { RawScheme, Scheme } from "@/types/scheme";
import { sampleSchemes } from "@/config/sampleSchemes";
import { type SchemeAdapter } from "./SchemeAdapter";

export class AicteAdapter implements SchemeAdapter {
  source = "AICTE";

  async fetch(): Promise<RawScheme[]> {
    return [{ name: "AICTE Pragati Scholarship for Girl Students" }];
  }

  normalise(): Scheme {
    return sampleSchemes[3];
  }
}
