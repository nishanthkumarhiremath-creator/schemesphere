import type { RawScheme, Scheme } from "@/types/scheme";

export interface SchemeAdapter {
  source: string;
  fetch(): Promise<RawScheme[]>;
  normalise(raw: RawScheme): Scheme;
}

export function text(raw: RawScheme, keys: string[], fallback = ""): string {
  for (const key of keys) {
    const value = raw[key];
    if (typeof value === "string" && value.trim().length > 0) return value.trim();
    if (typeof value === "number") return String(value);
  }
  return fallback;
}

export function stringList(raw: RawScheme, keys: string[], fallback: string[]): string[] {
  for (const key of keys) {
    const value = raw[key];
    if (Array.isArray(value)) return value.map(String).filter(Boolean);
    if (typeof value === "string" && value.trim()) return value.split(/[,\n]/).map((item) => item.trim()).filter(Boolean);
  }
  return fallback;
}

export function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "scheme";
}
