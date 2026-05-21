"use client";

import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVoiceInput } from "@/hooks/useVoiceInput";

export function VoiceInput({ onTranscript }: { onTranscript: (value: string) => void }) {
  const { listening, start } = useVoiceInput(onTranscript);
  return (
    <Button type="button" size="icon" variant={listening ? "primary" : "secondary"} onClick={start} aria-label="Speak">
      <Mic className="h-4 w-4" />
    </Button>
  );
}
