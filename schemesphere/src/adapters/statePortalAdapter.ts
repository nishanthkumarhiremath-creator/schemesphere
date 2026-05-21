import type { RawScheme, Scheme } from "@/types/scheme";
import { sampleSchemes } from "@/config/sampleSchemes";
import { type SchemeAdapter } from "./SchemeAdapter";

export class StatePortalAdapter implements SchemeAdapter {
  source = "State Government Portals";

  async fetch(): Promise<RawScheme[]> {
    return [{ state: "Karnataka", name: "Karnataka Vidyasiri Scholarship" }];
  }

  normalise(): Scheme {
    return sampleSchemes[5];
  }
}
