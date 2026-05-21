import { allSeedSchemes } from "@/config/sampleSchemes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeadlineCountdown } from "./DeadlineCountdown";

export function SchemeCalendar() {
  const deadlines = allSeedSchemes.filter((scheme) => scheme.deadline).slice(0, 8);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {deadlines.map((scheme) => (
        <Card key={scheme.slug}>
          <CardHeader>
            <CardTitle>{scheme.name}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300">
            <DeadlineCountdown deadline={scheme.deadline} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
