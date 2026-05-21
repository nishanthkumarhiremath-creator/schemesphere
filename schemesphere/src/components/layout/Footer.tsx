import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-4 py-10">
      <div className="mx-auto grid max-w-7xl gap-6 text-sm text-slate-300 md:grid-cols-4">
        <div>
          <p className="font-semibold text-white">SchemeSphere</p>
          <p className="mt-2">AI-assisted discovery for verified government and private schemes in India.</p>
        </div>
        <Link href="/about">Data sources</Link>
        <Link href="/verify-scheme">Scam detector</Link>
        <p>Always apply on the official source portal. SchemeSphere does not guarantee approval.</p>
      </div>
    </footer>
  );
}
