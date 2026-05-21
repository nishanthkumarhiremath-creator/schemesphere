import Link from "next/link";
import { Search, Sparkles } from "lucide-react";
import { LanguageSelector } from "@/components/common/LanguageSelector";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/search", label: "Search" },
  { href: "/find", label: "Find" },
  { href: "/assistant", label: "Assistant" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/82 backdrop-blur">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-teal-300 focus:px-4 focus:py-2 focus:text-slate-950">
        Skip to content
      </a>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-teal-300 text-slate-950">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          SchemeSphere
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/search">
              <Search className="h-4 w-4" />
              Search
            </Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
