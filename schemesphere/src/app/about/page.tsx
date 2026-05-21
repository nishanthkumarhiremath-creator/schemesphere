import type { Metadata } from "next";
import { dataSources } from "@/config/dataSources";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description: "Mission, data sources, verification approach, and contact for SchemeSphere."
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="max-w-3xl">
        <h1 className="text-3xl font-bold text-white">About SchemeSphere</h1>
        <p className="mt-4 text-slate-300">SchemeSphere helps Indian citizens discover government and private schemes with AI, regional language support, official source links, and accessibility-first design.</p>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-semibold text-white">Data sources</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {dataSources.map((source) => (
            <Card key={source.key}>
              <CardHeader><CardTitle>{source.name}</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-300">
                <p>{source.kind}</p>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-teal-200 hover:underline">{source.url}</a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
