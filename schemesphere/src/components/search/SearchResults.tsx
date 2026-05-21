"use client";

import { useMemo, useState } from "react";
import { allSeedSchemes } from "@/config/sampleSchemes";
import { searchSchemesLocally } from "@/services/searchService";
import { SchemeGrid } from "@/components/schemes/SchemeGrid";
import { SearchBar } from "./SearchBar";

export function SearchResults({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const results = useMemo(() => searchSchemesLocally(query, allSeedSchemes), [query]);
  return (
    <div className="space-y-6">
      <SearchBar initialQuery={query} onSearch={setQuery} />
      <SchemeGrid schemes={results} />
    </div>
  );
}
