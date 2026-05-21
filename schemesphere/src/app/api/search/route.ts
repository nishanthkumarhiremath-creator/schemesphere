import { NextResponse } from "next/server";
import { allSeedSchemes } from "@/config/sampleSchemes";
import { searchSchemesLocally, searchSuggestions } from "@/services/searchService";

export const runtime = "edge";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const query = url.searchParams.get("q") ?? "";
    return NextResponse.json({ query, results: searchSchemesLocally(query, allSeedSchemes), suggestions: searchSuggestions(query, allSeedSchemes) });
  } catch (error) {
    return NextResponse.json({ error: "Search failed", details: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
