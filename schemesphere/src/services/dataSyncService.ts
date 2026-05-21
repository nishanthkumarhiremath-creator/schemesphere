import type { AdapterSyncResult, Scheme } from "@/types/scheme";
import type { SchemeAdapter } from "@/adapters/SchemeAdapter";
import { MySchemeAdapter } from "@/adapters/mySchemeAdapter";
import { NspAdapter } from "@/adapters/nspAdapter";
import { BuddyForStudyAdapter } from "@/adapters/buddyForStudyAdapter";
import { VidyasaarathiAdapter } from "@/adapters/vidyasaarathiAdapter";
import { StartupIndiaAdapter } from "@/adapters/startupIndiaAdapter";
import { PmKisanAdapter } from "@/adapters/pmKisanAdapter";
import { AicteAdapter } from "@/adapters/aicteAdapter";
import { StatePortalAdapter } from "@/adapters/statePortalAdapter";

export const adapters: SchemeAdapter[] = [
  new MySchemeAdapter(),
  new NspAdapter(),
  new BuddyForStudyAdapter(),
  new VidyasaarathiAdapter(),
  new StartupIndiaAdapter(),
  new PmKisanAdapter(),
  new AicteAdapter(),
  new StatePortalAdapter()
];

export class DataSyncService {
  constructor(private readonly sourceAdapters: SchemeAdapter[] = adapters) {}

  async syncSource(source: string): Promise<AdapterSyncResult> {
    const adapter = this.sourceAdapters.find((item) => item.source.toLowerCase() === source.toLowerCase());
    if (!adapter) return { source, status: "FAILED", schemes: [], errorMessage: "Unknown source" };
    try {
      const raw = await adapter.fetch();
      const schemes = raw.map((item) => adapter.normalise(item));
      return { source: adapter.source, status: "SUCCESS", schemes };
    } catch (error) {
      return { source: adapter.source, status: "FAILED", schemes: [], errorMessage: error instanceof Error ? error.message : "Unknown sync error" };
    }
  }

  async syncAll(): Promise<AdapterSyncResult[]> {
    return Promise.all(this.sourceAdapters.map((adapter) => this.syncSource(adapter.source)));
  }

  mergeWithExisting(existing: Scheme[], incoming: Scheme[]): Scheme[] {
    const map = new Map(existing.map((scheme) => [scheme.slug, scheme]));
    for (const scheme of incoming) map.set(scheme.slug, scheme);
    return Array.from(map.values());
  }
}
