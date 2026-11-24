import type { ReactNode } from "react";
import { cn } from "./utils";

/**
 * One headline number with its label: "3 running", "12 / 32 vCPUs". Use a row
 * of these when the answer is a figure, not a trend (then it needs no chart).
 * `tone="warning"` colours the number when it is something to act on.
 */
export function StatTile({
  label,
  value,
  detail,
  icon,
  tone = "default",
  className,
}: {
  label: string;
  value: ReactNode;
  /** A short line of context under the number. */
  detail?: ReactNode;
  icon?: ReactNode;
  tone?: "default" | "warning";
  className?: string;
}) {
  return (
    <div
      className={cn("flex min-w-0 items-start gap-3 rounded-xl border border-border bg-card p-4", className)}
    >
      {icon ? (
        <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-5">
          {icon}
        </div>
      ) : null}
      <dl className="min-w-0">
        <dt className="truncate text-xs text-muted-foreground">{label}</dt>
        <dd className={cn("text-2xl leading-8 font-bold tabular-nums", tone === "warning" && "text-warning")}>
          {value}
        </dd>
        {detail ? <dd className="text-xs text-muted-foreground">{detail}</dd> : null}
      </dl>
    </div>
  );
}
