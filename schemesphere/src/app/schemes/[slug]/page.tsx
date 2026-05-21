import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allSeedSchemes } from "@/config/sampleSchemes";
import { SchemeDetail } from "@/components/schemes/SchemeDetail";

export const revalidate = 3600;

export function generateStaticParams() {
  return allSeedSchemes.map((scheme) => ({ slug: scheme.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolved = await params;
  const scheme = allSeedSchemes.find((item) => item.slug === resolved.slug);
  return {
    title: scheme ? scheme.name : "Scheme",
    description: scheme?.summary ?? "Scheme details and eligibility information.",
    openGraph: { title: scheme?.name ?? "SchemeSphere Scheme", description: scheme?.summary ?? "" }
  };
}

export default async function SchemePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolved = await params;
  const scheme = allSeedSchemes.find((item) => item.slug === resolved.slug);
  if (!scheme) notFound();
  const related = allSeedSchemes.filter((item) => item.category === scheme.category && item.slug !== scheme.slug).slice(0, 3);
  return <SchemeDetail scheme={scheme} related={related} />;
}
