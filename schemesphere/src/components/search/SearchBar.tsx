"use client";

import { useState } from "react";
import { Mic, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchBar({ initialQuery = "", onSearch }: { initialQuery?: string; onSearch?: (query: string) => void }) {
  const [query, setQuery] = useState(initialQuery);
  return (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch?.(query);
      }}
    >
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search schemes in natural language" aria-label="Search schemes" />
      <Button type="button" variant="secondary" size="icon" aria-label="Voice search">
        <Mic className="h-4 w-4" />
      </Button>
      <Button type="submit">
        <Search className="h-4 w-4" />
        Search
      </Button>
    </form>
  );
}
