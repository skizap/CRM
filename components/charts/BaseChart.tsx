"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function BaseChart({
  title,
  description,
  loading,
  className,
  children,
}: {
  title: string;
  description?: string;
  loading?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Card className={cn("h-full", className)}>
      <CardHeader className="items-start">
        <div>
          <p className="text-sm font-semibold text-[var(--color-text)]">{title}</p>
          {description ? (
            <p className="text-xs text-[var(--color-text-secondary)]">{description}</p>
          ) : null}
        </div>
      </CardHeader>
      <CardContent>
        {loading ? <Skeleton className="h-[240px] w-full" /> : children}
      </CardContent>
    </Card>
  );
}
