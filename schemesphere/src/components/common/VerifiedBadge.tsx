import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function VerifiedBadge({ verified }: { verified: boolean }) {
  if (!verified) return <Badge>Private source</Badge>;
  return (
    <Badge className="border-teal-300/30 bg-teal-300/12 text-teal-100">
      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
      Verified
    </Badge>
  );
}
