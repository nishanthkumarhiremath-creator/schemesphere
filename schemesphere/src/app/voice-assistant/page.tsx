import type { Metadata } from "next";
import { VoiceAssistant } from "@/components/chat/VoiceAssistant";

export const metadata: Metadata = {
  title: "Voice Assistant",
  description: "Full-page multilingual voice assistant for Indian schemes."
};

export default function VoiceAssistantPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Voice assistant</h1>
      <VoiceAssistant />
    </div>
  );
}
