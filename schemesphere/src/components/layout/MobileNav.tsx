"use client";

import Link from "next/link";
import { Bot, Home, Search, UserRound, LayoutDashboard } from "lucide-react";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/search", label: "Search", icon: Search },
  { href: "/assistant", label: "Assistant", icon: Bot },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/find", label: "Profile", icon: UserRound }
];

export function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-slate-950/95 px-2 py-2 backdrop-blur md:hidden" aria-label="Mobile navigation">
      <div className="grid grid-cols-5 gap-1">
        {items.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="flex flex-col items-center gap-1 rounded-md px-2 py-1.5 text-xs text-slate-300 hover:bg-white/10 hover:text-white">
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
