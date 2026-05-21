import type { SchemeSearchResult } from "@/types/scheme";
import { SchemeCard } from "./SchemeCard";

export function SchemeGrid({ schemes }: { schemes: SchemeSearchResult[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {schemes.map((scheme) => (
        <SchemeCard key={scheme.slug} scheme={scheme} />
      ))}
    </div>
  );
}
