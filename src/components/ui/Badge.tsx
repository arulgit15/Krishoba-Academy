import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeVariant =
  | "academic"
  | "saffron"
  | "teal"
  | "open"
  | "closing-soon"
  | "expired"
  | "upcoming"
  | "verify";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  academic: "border border-academic-border bg-academic-tint text-primary",
  saffron: "border border-saffron/35 bg-saffron-soft text-saffron-ink",
  teal: "border border-teal/40 bg-teal-soft text-teal-ink",
  open: "border border-status-open-ink/20 bg-status-open-bg text-status-open-ink",
  "closing-soon":
    "border border-status-closing-ink/25 bg-status-closing-bg text-status-closing-ink",
  expired:
    "border border-status-expired-ink/20 bg-status-expired-bg text-status-expired-ink",
  upcoming: "border border-academic-border bg-academic-tint text-navy",
  verify: "border border-saffron/45 bg-saffron-soft text-saffron-ink",
};

export function Badge({
  children,
  variant = "academic",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-none",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
