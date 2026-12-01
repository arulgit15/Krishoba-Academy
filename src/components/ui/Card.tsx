import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps {
  children: ReactNode;
  interactive?: boolean;
  texture?: "none" | "dots" | "ruled";
  className?: string;
}

export function Card({
  children,
  interactive = false,
  texture = "none",
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "surface-paper min-w-0 rounded-xl p-5 sm:p-6",
        interactive && "card-interactive",
        texture === "dots" && "bg-dot-matrix",
        texture === "ruled" && "bg-notebook-ruled",
        className
      )}
    >
      {children}
    </div>
  );
}
