"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, GitCompare, ArrowRight } from "lucide-react";
import type { SchemeSearchResult } from "@/types/scheme";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SourceBadge } from "@/components/common/SourceBadge";
import { VerifiedBadge } from "@/components/common/VerifiedBadge";
import { DeadlineCountdown } from "@/components/common/DeadlineCountdown";
import { formatCurrency } from "@/lib/utils";

export function SchemeCard({ scheme }: { scheme: SchemeSearchResult }) {
  return (
    <motion.article whileHover={{ y: -3 }} transition={{ duration: 0.18 }}>
      <Card className="h-full">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <VerifiedBadge verified={scheme.verified} />
            <SourceBadge source={scheme.source} url={scheme.sourceUrl} />
            {scheme.score !== undefined && <Badge>{scheme.score}% match</Badge>}
          </div>
          <CardTitle>{scheme.name}</CardTitle>
          <p className="text-sm text-slate-300">{scheme.summary}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge>{scheme.category}</Badge>
            {scheme.state && <Badge>{scheme.state}</Badge>}
            <Badge>{formatCurrency(scheme.benefitAmount)}</Badge>
          </div>
          <p className="text-sm text-slate-300">
            <span className="text-slate-100">Deadline: </span>
            <DeadlineCountdown deadline={scheme.deadline} />
          </p>
          {scheme.reason && <p className="text-sm text-teal-100">{scheme.reason}</p>}
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm">
              <Link href={`/schemes/${scheme.slug}`}>
                View details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="sm" variant="secondary" aria-label={`Bookmark ${scheme.name}`}>
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="outline" aria-label={`Compare ${scheme.name}`}>
              <GitCompare className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.article>
  );
}
