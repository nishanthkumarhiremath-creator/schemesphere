import type { Metadata } from "next";
import { ChatWindow } from "@/components/chat/ChatWindow";

export const metadata: Metadata = {
  title: "AI Assistant",
  description: "Scheme-only AI assistant for eligibility, documents, application process, and scheme comparisons."
};

export default function AssistantPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
      <aside className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
        <h1 className="text-xl font-semibold text-white">SchemeSphere assistant</h1>
        <p className="mt-2 text-sm text-slate-300">Ask about schemes, eligibility, documents, comparisons, and official application links.</p>
      </aside>
      <ChatWindow />
    </div>
  );
}
