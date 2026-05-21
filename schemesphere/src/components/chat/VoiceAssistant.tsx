"use client";

import { useState } from "react";
import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVoiceInput } from "@/hooks/useVoiceInput";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";

export function VoiceAssistant() {
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("");
  const { speak } = useTextToSpeech("en-IN");
  const { listening, start } = useVoiceInput(async (value) => {
    setTranscript(value);
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: value, language: "en", history: [], voice: true })
    });
    const data = (await response.json()) as { reply?: string };
    const answer = data.reply ?? "";
    setReply(answer);
    speak(answer);
  });
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 rounded-lg border border-white/10 bg-white/[0.05] p-8 text-center">
      <Button size="icon" className="h-28 w-28 rounded-full" onMouseDown={start} onClick={start} aria-label="Hold to speak">
        <Mic className="h-10 w-10" />
      </Button>
      <div className="flex h-16 items-center gap-1" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index} className="w-1 rounded-full bg-teal-300" style={{ height: listening ? `${20 + (index % 6) * 7}px` : "12px" }} />
        ))}
      </div>
      <p className="text-slate-300">{transcript || "Press the microphone and ask about a scheme."}</p>
      {reply && <p className="max-w-xl text-lg text-white">{reply}</p>}
    </div>
  );
}
