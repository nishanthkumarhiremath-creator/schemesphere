"use client";

import { useState } from "react";
import { Bot, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatWindow } from "./ChatWindow";

export function ChatBubble() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-36 right-4 z-40 md:bottom-24">
      {open && <div className="mb-3 w-[min(24rem,calc(100vw-2rem))] rounded-lg border border-white/10 bg-slate-950 shadow-glow"><ChatWindow compact /></div>}
      <Button size="icon" aria-label="Open assistant" onClick={() => setOpen((value) => !value)}>
        {open ? <X className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
      </Button>
    </div>
  );
}
