import type { Metadata } from "next";
import { allSeedSchemes } from "@/config/sampleSchemes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Admin",
  description: "Admin panel for schemes, sync logs, translations, analytics, reviews, reports, notifications, and roles."
};

export default async function AdminPage() {
  const names = ["MyScheme", "National Scholarship Portal", "Buddy4Study", "Startup India"];
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Admin control room</h1>
      <div className="grid gap-4 md:grid-cols-4">
        <Stat title="Schemes" value={String(allSeedSchemes.length)} />
        <Stat title="Translations missing" value="18" />
        <Stat title="Pending reviews" value="7" />
        <Stat title="Reports" value="3" />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Manual sync</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-4">
          {names.map((source) => <Button key={source} variant="secondary">{source}</Button>)}
        </CardContent>
      </Card>
      <div className="overflow-x-auto rounded-lg border border-white/10">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/[0.06] text-white"><tr><th className="p-3">Scheme</th><th className="p-3">Source</th><th className="p-3">Status</th></tr></thead>
          <tbody className="divide-y divide-white/10 text-slate-300">
            {allSeedSchemes.slice(0, 10).map((scheme) => <tr key={scheme.slug}><td className="p-3">{scheme.name}</td><td className="p-3">{scheme.source}</td><td className="p-3">{scheme.verified ? "Verified" : "Review"}</td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: string }) {
  return <Card><CardContent className="p-5"><p className="text-2xl font-bold text-teal-200">{value}</p><p className="text-slate-300">{title}</p></CardContent></Card>;
}
