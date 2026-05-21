import Link from "next/link";
import { GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CompareBar({ count = 0 }: { count?: number }) {
  return (
    <div className="fixed inset-x-4 bottom-20 z-40 rounded-lg border border-white/10 bg-slate-900/95 p-3 shadow-glow backdrop-blur md:bottom-4 md:left-auto md:w-96">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-200">{count} schemes selected</p>
        <Button asChild size="sm">
          <Link href="/compare">
            <GitCompare className="h-4 w-4" />
            Compare
          </Link>
        </Button>
      </div>
    </div>
  );
}
