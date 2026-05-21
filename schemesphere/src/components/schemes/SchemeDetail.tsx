import Link from "next/link";
import { Download, Share2, Volume2 } from "lucide-react";
import type { Scheme } from "@/types/scheme";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VerifiedBadge } from "@/components/common/VerifiedBadge";
import { SourceBadge } from "@/components/common/SourceBadge";
import { DeadlineCountdown } from "@/components/common/DeadlineCountdown";
import { formatCurrency } from "@/lib/utils";

export function SchemeDetail({ scheme, related }: { scheme: Scheme; related: Scheme[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    name: scheme.name,
    description: scheme.summary,
    serviceType: scheme.category,
    url: scheme.officialLink
  };
  return (
    <article className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="rounded-lg border border-white/10 bg-white/[0.06] p-6">
        <div className="flex flex-wrap gap-2">
          <VerifiedBadge verified={scheme.verified} />
          <SourceBadge source={scheme.source} url={scheme.sourceUrl} />
          <Badge>{scheme.schemeType.replace("_", " ")}</Badge>
        </div>
        <h1 className="mt-5 max-w-4xl text-3xl font-bold text-white md:text-5xl">{scheme.name}</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">{scheme.summary}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild>
            <a href={scheme.officialLink} target="_blank" rel="noopener noreferrer">
              View on {scheme.source}
            </a>
          </Button>
          <Button variant="secondary">
            <Volume2 className="h-4 w-4" />
            Read aloud
          </Button>
          <Button variant="outline">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4" />
            PDF
          </Button>
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <InfoCard title="Key benefits" items={[...scheme.benefits, `Estimated benefit: ${formatCurrency(scheme.benefitAmount)}`]} />
          <InfoCard title="Eligibility criteria" items={Object.entries(scheme.eligibilityCriteria).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(", ") : String(value)}`)} />
          <InfoCard title="Required documents" items={scheme.requiredDocuments} />
          <InfoCard title="Application process" items={scheme.applicationProcess.map((step, index) => `${index + 1}. ${step}`)} />
          <InfoCard title="FAQs" items={["Who can apply? Check the eligibility section above.", "Where do I apply? Use the official source button.", "Is SchemeSphere the application portal? No, always submit on the official portal."]} />
        </div>
        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Deadline</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">
              <DeadlineCountdown deadline={scheme.deadline} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Nearby help</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-300">
              <p>Visit your nearest CSC, district collectorate, or block office for offline support.</p>
              <div className="aspect-video rounded-md border border-white/10 bg-slate-900" aria-label="Map placeholder for nearby offices" />
            </CardContent>
          </Card>
        </aside>
      </div>
      <section>
        <h2 className="mb-4 text-2xl font-semibold text-white">Related schemes</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Link key={item.slug} href={`/schemes/${item.slug}`} className="rounded-lg border border-white/10 bg-white/[0.05] p-4 text-slate-200 hover:bg-white/10">
              {item.name}
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-slate-300">
          {items.map((item) => (
            <li key={item} className="rounded-md bg-white/[0.04] px-3 py-2">
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
