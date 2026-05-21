"use client";

import { categories } from "@/config/categories";
import { Button } from "@/components/ui/button";

export function SchemeFilters({ onSelect }: { onSelect?: (category: string) => void }) {
  return (
    <div className="space-y-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <p className="font-medium text-white">Filters</p>
      {categories.map((category) => (
        <Button key={category.slug} variant="ghost" className="w-full justify-start" onClick={() => onSelect?.(category.name)}>
          {category.name}
        </Button>
      ))}
    </div>
  );
}
