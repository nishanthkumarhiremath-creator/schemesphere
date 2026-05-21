import type { Metadata } from "next";
import { allSeedSchemes } from "@/config/sampleSchemes";
import { CompareTable } from "@/components/schemes/CompareTable";

export const metadata: Metadata = {
  title: "Compare Schemes",
  description: "Compare benefits, eligibility, deadlines, documents, and official application links."
};

export default function ComparePage() {
  const schemes = allSeedSchemes.slice(0, 4);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Compare schemes</h1>
      <div className="rounded-lg border border-teal-300/20 bg-teal-300/10 p-4 text-teal-50">Best for you: Ayushman Bharat PM-JAY has the highest immediate benefit if your family is eligible.</div>
      <CompareTable schemes={schemes} />
    </div>
  );
}
