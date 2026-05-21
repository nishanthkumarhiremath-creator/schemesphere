"use client";

import { useEffect, useState } from "react";
import { Contrast, Type } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AccessibilityBar() {
  const [contrast, setContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("high-contrast", contrast);
    document.documentElement.classList.toggle("large-text", largeText);
    localStorage.setItem("schemesphere-contrast", String(contrast));
    localStorage.setItem("schemesphere-large-text", String(largeText));
  }, [contrast, largeText]);
  return (
    <div className="fixed bottom-20 right-4 z-40 flex flex-col gap-2 md:bottom-4">
      <Button size="icon" variant="secondary" aria-label="Toggle high contrast" onClick={() => setContrast((value) => !value)}>
        <Contrast className="h-4 w-4" />
      </Button>
      <Button size="icon" variant="secondary" aria-label="Toggle large text" onClick={() => setLargeText((value) => !value)}>
        <Type className="h-4 w-4" />
      </Button>
    </div>
  );
}
