import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, HeartPulse, Rocket, ShieldCheck, Sprout } from "lucide-react";
import { allSeedSchemes } from "@/config/sampleSchemes";
import { categories } from "@/config/categories";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SearchBar } from "@/components/search/SearchBar";
import { SchemeGrid } from "@/components/schemes/SchemeGrid";

export const metadata: Metadata = {
  title: "AI Scheme Finder for India",
  description: "Discover eligible government schemes, scholarships, grants, fellowships, startup support, and subsidies in India."
};

const icons = [GraduationCap, Sprout, ShieldCheck, Rocket, HeartPulse];

export default function LandingPage() {
  return (
    <div className="space-y-16">
      <section className="grid min-h-[calc(100vh-10rem)] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1 text-sm text-teal-100">12 languages • AI matching • verified links</p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-normal text-white md:text-6xl">Find the right schemes in minutes</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">Search government schemes, scholarships, grants, fellowships, subsidies, and private aid across India in simple language.</p>
          <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.06] p-3">
            <SearchBar />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/find">Start eligibility quiz <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/verify-scheme">Check suspicious scheme</Link>
            </Button>
          </div>
        </div>
        <div className="grid gap-4">
          {allSeedSchemes.slice(0, 3).map((scheme) => (
            <Card key={scheme.slug}>
              <CardHeader>
                <CardTitle>{scheme.name}</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-300">{scheme.summary}</CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        <Stat value="30+" label="schemes in seed database" />
        <Stat value="12" label="Indian languages supported" />
        <Stat value="24h" label="government source refresh cadence" />
      </section>
      <section>
        <h2 className="mb-6 text-2xl font-semibold text-white">Browse by need</h2>
        <div className="grid gap-4 md:grid-cols-5">
          {categories.map((category, index) => {
            const Icon = icons[index] ?? ShieldCheck;
            return (
              <Link key={category.slug} href={`/search?category=${encodeURIComponent(category.name)}`} className="rounded-lg border border-white/10 bg-white/[0.05] p-5 hover:bg-white/10">
                <Icon className="h-7 w-7 text-teal-200" />
                <p className="mt-4 font-medium text-white">{category.name}</p>
                <p className="mt-2 text-sm text-slate-400">{category.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
      <section>
        <h2 className="mb-6 text-2xl font-semibold text-white">Featured schemes</h2>
        <SchemeGrid schemes={allSeedSchemes.slice(0, 6).map((scheme) => ({ ...scheme, score: 88, reason: "Popular verified scheme." }))} />
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Card>
      <CardContent className="p-6">
        <p className="text-3xl font-bold text-teal-200">{value}</p>
        <p className="mt-2 text-slate-300">{label}</p>
      </CardContent>
    </Card>
  );
}
