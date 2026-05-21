import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/SearchResults";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Search Schemes",
  description: "Search government schemes, scholarships, grants, and subsidies using natural language."
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const resolved = await searchParams;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Search schemes</h1>
        <p className="mt-2 text-slate-300">Use natural language, voice search, and filters to find relevant schemes.</p>
      </div>
      <Suspense fallback={<Skeleton className="h-96" />}>
        <SearchResults initialQuery={resolved.q ?? ""} />
      </Suspense>
    </div>
  );
}
