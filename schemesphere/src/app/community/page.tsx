import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Community",
  description: "Find mentors and beneficiaries who can share scheme application experience."
};

const mentors = [
  { name: "Asha K.", scheme: "AICTE Pragati Scholarship", state: "Karnataka" },
  { name: "Rahul M.", scheme: "PM-KISAN Samman Nidhi", state: "Maharashtra" },
  { name: "Nida F.", scheme: "HDFC Bank Parivartan Scholarship", state: "Kerala" }
];

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Mentor connect</h1>
      <Input placeholder="Search mentors by scheme, state, or category" />
      <div className="grid gap-4 md:grid-cols-3">
        {mentors.map((mentor) => (
          <Card key={mentor.name}>
            <CardHeader>
              <CardTitle>{mentor.name}</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">{mentor.scheme} • {mentor.state}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
