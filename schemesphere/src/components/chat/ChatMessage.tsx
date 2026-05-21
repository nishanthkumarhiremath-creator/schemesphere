import type { ChatMessage as ChatMessageType } from "@/types/api";
import { cn } from "@/lib/utils";

export function ChatMessage({ message }: { message: ChatMessageType }) {
  return (
    <div className={cn("rounded-lg px-4 py-3 text-sm", message.role === "user" ? "ml-auto bg-teal-300 text-slate-950" : "mr-auto bg-white/10 text-slate-100")}>
      {message.content}
    </div>
  );
}
