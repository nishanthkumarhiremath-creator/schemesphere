"use client";

import { useEffect, useState } from "react";
import { defaultLanguage } from "@/config/languages";

export function useLanguage() {
  const [language, setLanguageState] = useState(defaultLanguage);
  useEffect(() => {
    setLanguageState(localStorage.getItem("schemesphere-language") ?? defaultLanguage);
  }, []);
  function setLanguage(next: string) {
    setLanguageState(next);
    localStorage.setItem("schemesphere-language", next);
  }
  return { language, setLanguage };
}
