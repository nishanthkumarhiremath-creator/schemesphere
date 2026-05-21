import type { Metadata } from "next";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Grievance Tracker",
  description: "Map scheme application issues to the right grievance authority and escalation path."
};

export default function GrievancePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold text-white">Grievance tracker</h1>
      <p className="text-slate-300">Log rejection, delay, portal error, or unfair demand. SchemeSphere suggests CPGRAMS, ministry, or state portal escalation.</p>
      <Input placeholder="Scheme name" />
      <Input placeholder="Issue type" />
      <Textarea placeholder="Describe the issue and reference number if available" />
      <Button>Generate escalation path</Button>
      <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 text-slate-300">
        Suggested path: start with the official portal grievance desk, then CPGRAMS for central schemes, and state grievance portal for state schemes.
      </div>
    </div>
  );
}
