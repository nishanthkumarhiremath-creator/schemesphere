import Link from "next/link";

export function Sidebar({ items }: { items: { href: string; label: string }[] }) {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/10 p-4 lg:block">
      <nav className="space-y-1">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="block rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white">
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
