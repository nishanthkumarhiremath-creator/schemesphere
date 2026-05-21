import type { Metadata } from "next";
import { SchemeCalendar } from "@/components/common/SchemeCalendar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Deadline Calendar",
  description: "Monthly view of scheme deadlines with export and reminders."
};

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-white">Deadline calendar</h1>
          <p className="mt-2 text-slate-300">Track deadline reminders for saved and recommended schemes.</p>
        </div>
        <Button>Export iCal</Button>
      </div>
      <SchemeCalendar />
    </div>
  );
}
