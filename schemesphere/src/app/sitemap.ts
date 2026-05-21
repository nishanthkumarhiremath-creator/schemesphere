import type { MetadataRoute } from "next";
import { allSeedSchemes } from "@/config/sampleSchemes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const staticRoutes = ["", "/search", "/find", "/assistant", "/dashboard", "/compare", "/check-documents", "/verify-scheme", "/grievance", "/calendar", "/community", "/about"];
  return [
    ...staticRoutes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() })),
    ...allSeedSchemes.map((scheme) => ({ url: `${base}/schemes/${scheme.slug}`, lastModified: new Date(scheme.lastSynced ?? Date.now()) }))
  ];
}
