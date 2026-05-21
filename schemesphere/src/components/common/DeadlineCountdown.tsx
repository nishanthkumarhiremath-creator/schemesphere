import { differenceInDays } from "date-fns";
import { formatDate } from "@/lib/utils";

export function DeadlineCountdown({ deadline }: { deadline: string | null }) {
  if (!deadline) return <span>Open or rolling</span>;
  const days = differenceInDays(new Date(deadline), new Date());
  return <span>{formatDate(deadline)}{days >= 0 && days <= 30 ? `, ${days} days left` : ""}</span>;
}
