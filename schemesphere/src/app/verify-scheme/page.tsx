"use client";

import { useState } from "react";
import { ShieldAlert } from "lucide-react";
import { analyseSchemeClaim } from "@/services/scamDetectorService";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function VerifySchemePage() {
  const [input, setInput] = useState("");
  const analysis = input ? analyseSchemeClaim(input) : null;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold text-white">Scam detector</h1>
      <p className="text-slate-300">Paste a scheme URL, WhatsApp message, or scheme name. SchemeSphere checks verified data and suspicious signals.</p>
      <Textarea value={input} onChange={(event) => setInput(event.target.value)} placeholder="Paste suspicious scheme message or URL" />
      <Button>
        <ShieldAlert className="h-4 w-4" />
        Verify
      </Button>
      {analysis && (
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
          <p className="text-2xl font-semibold text-white">{analysis.verdict}</p>
          <p className="mt-2 text-slate-300">{analysis.explanation}</p>
          {analysis.matchedScheme && <p className="mt-2 text-teal-100">Matched: {analysis.matchedScheme}</p>}
        </div>
      )}
    </div>
  );
}
