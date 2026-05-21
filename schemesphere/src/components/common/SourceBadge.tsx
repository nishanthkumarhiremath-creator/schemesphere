import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function SourceBadge({ source, url }: { source: string; url: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open source ${source}`}>
      <Badge>
        {source}
        <ExternalLink className="h-3 w-3" aria-hidden="true" />
      </Badge>
    </a>
  );
}
