import * as React from "react";
import { cn } from "@/lib/utils";

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-surface/50 p-10 text-center",
        className
      )}
    >
      <div className="text-base font-medium">{title}</div>
      {description ? <div className="max-w-sm text-sm text-muted">{description}</div> : null}
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
