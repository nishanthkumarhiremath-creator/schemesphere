"use client";

import { useEffect, useState } from "react";
import { Globe2 } from "lucide-react";
import { supportedLanguages } from "@/config/languages";

export function LanguageSelector() {
  const [language, setLanguage] = useState("en");
  useEffect(() => {
    setLanguage(localStorage.getItem("schemesphere-language") ?? "en");
  }, []);
  return (
    <label className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100">
      <Globe2 className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">Language</span>
      <select
        value={language}
        onChange={(event) => {
          setLanguage(event.target.value);
          localStorage.setItem("schemesphere-language", event.target.value);
        }}
        className="bg-transparent text-slate-100 outline-none"
      >
        {supportedLanguages.map((item) => (
          <option key={item.code} value={item.code} className="bg-slate-950">
            {item.nativeLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
