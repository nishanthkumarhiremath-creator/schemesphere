import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const rows = [
  { scheme: "PM-KISAN Samman Nidhi", status: "Documents Submitted" },
  { scheme: "AICTE Pragati Scholarship", status: "Interested" },
  { scheme: "Ayushman Bharat PM-JAY", status: "Approved" }
];

export function ApplicationTracker() {
  return (
    <div className="grid gap-4">
      {rows.map((row) => (
        <Card key={row.scheme}>
          <CardHeader>
            <CardTitle>{row.scheme}</CardTitle>
          </CardHeader>
          <CardContent className="text-slate-300">{row.status}</CardContent>
        </Card>
      ))}
    </div>
  );
}
