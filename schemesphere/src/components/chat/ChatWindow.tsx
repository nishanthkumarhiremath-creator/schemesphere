"use client";

import { useState } from "react";
import type { ChatMessage as ChatMessageType } from "@/types/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatMessage } from "./ChatMessage";
import { VoiceInput } from "./VoiceInput";

export function ChatWindow({ compact = false }: { compact?: boolean }) {
  const [history, setHistory] = useState<ChatMessageType[]>([
    { role: "assistant", content: "Tell me your situation or a scheme name. I will keep it scheme-related and simple." }
  ]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(text: string) {
    if (!text.trim()) return;
    const nextHistory: ChatMessageType[] = [...history, { role: "user", content: text }];
    setHistory(nextHistory);
    setMessage("");
    setLoading(true);
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text, language: "en", history: nextHistory })
    });
    const data = (await response.json()) as { reply?: string };
    setHistory([...nextHistory, { role: "assistant", content: data.reply ?? "I could not answer that right now." }]);
    setLoading(false);
  }

  return (
    <section className={compact ? "flex h-[34rem] flex-col" : "flex min-h-[70vh] flex-col rounded-lg border border-white/10 bg-white/[0.05]"}>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {history.map((item, index) => (
          <ChatMessage key={`${item.role}-${index}`} message={item} />
        ))}
        {loading && <ChatMessage message={{ role: "assistant", content: "Checking verified scheme context..." }} />}
      </div>
      <form
        className="flex gap-2 border-t border-white/10 p-3"
        onSubmit={(event) => {
          event.preventDefault();
          void send(message);
        }}
      >
        <Input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask about schemes, eligibility, documents, or how to apply" />
        <VoiceInput onTranscript={(value) => setMessage(value)} />
        <Button type="submit">Send</Button>
      </form>
    </section>
  );
}
