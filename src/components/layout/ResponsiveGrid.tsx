import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type GridColumns = 2 | 3 | 4;

interface ResponsiveGridProps {
  children: ReactNode;
  columns?: GridColumns;
  gap?: "sm" | "md" | "lg";
  className?: string;
}

const COLUMN_CLASSES: Record<GridColumns, string> = {
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

const GAP_CLASSES = {
  sm: "gap-3 sm:gap-4",
  md: "gap-4 sm:gap-5 lg:gap-6",
  lg: "gap-5 sm:gap-6 lg:gap-8",
};

/**
 * Mobile-first grid that collapses cleanly to 1 column at 320px
 * and applies `grid-safe` (`min-width: 0` on children) to prevent overflow.
 */
export function ResponsiveGrid({
  children,
  columns = 3,
  gap = "md",
  className,
}: ResponsiveGridProps) {
  return (
    <div
      className={cn(
        "grid grid-safe",
        COLUMN_CLASSES[columns],
        GAP_CLASSES[gap],
        className
      )}
    >
      {children}
    </div>
  );
}
