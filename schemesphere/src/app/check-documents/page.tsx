"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { analyseExtractedText } from "@/services/ocrService";

export default function CheckDocumentsPage() {
  const [text, setText] = useState("");
  const analysis = text ? analyseExtractedText(text) : null;
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Document checker</h1>
      <div className="rounded-lg border border-dashed border-white/20 bg-white/[0.05] p-8 text-center">
        <UploadCloud className="mx-auto h-10 w-10 text-teal-200" />
        <p className="mt-3 text-slate-300">Upload OCR is supported through the API. Paste extracted text here for instant local analysis.</p>
      </div>
      <Textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="Paste text from income certificate, caste certificate, Aadhaar, or marksheet" />
      {analysis && (
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 text-slate-200">
          <p className="text-xl font-semibold text-white">{analysis.documentType}</p>
          <p className="mt-2">Detected name: {analysis.fields.detectedName || "Not found"}</p>
          <p>Detected number: {analysis.fields.detectedNumber || "Not found"}</p>
          {analysis.warnings.map((warning) => <p key={warning} className="mt-2 text-amber-200">{warning}</p>)}
        </div>
      )}
      <Button>Generate my checklist</Button>
    </div>
  );
}
