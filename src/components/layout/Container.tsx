import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type ContainerWidth = "default" | "wide" | "narrow";

interface ContainerProps {
  children: ReactNode;
  width?: ContainerWidth;
  className?: string;
}

const WIDTH_CLASSES: Record<ContainerWidth, string> = {
  narrow: "max-w-4xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

/**
 * Responsive safe-area-aware container preventing horizontal overflow across 320px-1920px.
 */
export function Container({
  children,
  width = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "container-safe-px mx-auto w-full",
        WIDTH_CLASSES[width],
        className
      )}
    >
      {children}
    </div>
  );
}
