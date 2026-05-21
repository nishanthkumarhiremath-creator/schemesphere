import type { Scheme } from "@/types/scheme";
import { Button } from "@/components/ui/button";

export function CompareTable({ schemes }: { schemes: Scheme[] }) {
  const rows = [
    { label: "Benefit", render: (scheme: Scheme) => scheme.benefits.join(", ") },
    { label: "Eligibility", render: (scheme: Scheme) => Object.values(scheme.eligibilityCriteria).flat().join(", ") || "Broad eligibility" },
    { label: "Deadline", render: (scheme: Scheme) => scheme.deadline ?? "Open" },
    { label: "Documents", render: (scheme: Scheme) => scheme.requiredDocuments.join(", ") },
    { label: "Official link", render: (scheme: Scheme) => scheme.officialLink }
  ];
  return (
    <div className="overflow-x-auto rounded-lg border border-white/10">
      <table className="min-w-full divide-y divide-white/10 text-left text-sm">
        <thead className="bg-white/[0.06] text-white">
          <tr>
            <th className="p-4">Field</th>
            {schemes.map((scheme) => (
              <th key={scheme.slug} className="p-4">{scheme.name}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10 text-slate-300">
          {rows.map((row) => (
            <tr key={row.label}>
              <th className="p-4 text-white">{row.label}</th>
              {schemes.map((scheme) => (
                <td key={scheme.slug} className="max-w-xs p-4 align-top">{row.render(scheme)}</td>
              ))}
            </tr>
          ))}
          <tr>
            <th className="p-4 text-white">Apply</th>
            {schemes.map((scheme) => (
              <td key={scheme.slug} className="p-4">
                <Button asChild size="sm">
                  <a href={scheme.officialLink} target="_blank" rel="noopener noreferrer">Open</a>
                </Button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
