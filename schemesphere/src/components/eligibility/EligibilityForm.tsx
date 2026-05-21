"use client";

import { useState } from "react";
import type { EligibilityProfile } from "@/types/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const questions: { key: keyof EligibilityProfile; label: string; options?: string[] }[] = [
  { key: "age", label: "Age" },
  { key: "income", label: "Annual family income", options: ["below-1l", "1-2.5l", "2.5-5l", "5-8l", "above-8l"] },
  { key: "casteCategory", label: "Caste category", options: ["General", "OBC", "SC", "ST", "EWS"] },
  { key: "gender", label: "Gender", options: ["Female", "Male", "Other"] },
  { key: "disability", label: "Disability", options: ["none", "visual", "hearing", "locomotor", "other"] },
  { key: "education", label: "Education level", options: ["no formal", "1-5", "6-10", "10+2", "graduate", "postgraduate", "PhD"] },
  { key: "occupation", label: "Occupation", options: ["student", "farmer", "self-employed", "unemployed", "salaried", "entrepreneur"] },
  { key: "state", label: "State or UT" },
  { key: "areaType", label: "Area type", options: ["rural", "urban", "semi-urban"] },
  { key: "minority", label: "Minority community" }
];

export function EligibilityForm({ onComplete }: { onComplete: (profile: EligibilityProfile) => void }) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<EligibilityProfile>({});
  const question = questions[step];
  const progress = Math.round(((step + 1) / questions.length) * 100);

  function setValue(value: string) {
    setProfile((current) => ({ ...current, [question.key]: question.key === "age" ? Number(value) : value }));
  }

  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-white/10 bg-white/[0.06] p-6">
      <div className="mb-6 h-2 rounded-full bg-white/10">
        <div className="h-2 rounded-full bg-teal-300" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-sm text-slate-400">Question {step + 1} of {questions.length}</p>
      <h2 className="mt-2 text-2xl font-semibold text-white">{question.label}</h2>
      <div className="mt-6">
        {question.options ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {question.options.map((option) => (
              <Button key={option} variant="secondary" className="justify-start" onClick={() => setValue(option)}>
                {option}
              </Button>
            ))}
          </div>
        ) : (
          <Input onChange={(event) => setValue(event.target.value)} placeholder={question.label} />
        )}
      </div>
      <div className="mt-8 flex justify-between">
        <Button variant="ghost" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))}>Back</Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => (step === questions.length - 1 ? onComplete(profile) : setStep((value) => value + 1))}>Skip</Button>
          <Button onClick={() => (step === questions.length - 1 ? onComplete(profile) : setStep((value) => value + 1))}>
            {step === questions.length - 1 ? "Show results" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
}
