import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type SectionSurface = "ivory" | "sand" | "academic" | "paper";
export type SectionTexture = "none" | "grain" | "grid" | "dots";

interface SectionProps {
  id?: string;
  children: ReactNode;
  surface?: SectionSurface;
  texture?: SectionTexture;
  spacing?: "default" | "compact" | "none";
  bordered?: boolean;
  className?: string;
  ariaLabelledBy?: string;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  ivory: "surface-ivory",
  sand: "surface-sand",
  academic: "surface-academic-tint",
  paper: "bg-paper",
};

const TEXTURE_CLASSES: Record<SectionTexture, string> = {
  none: "",
  grain: "bg-paper-grain",
  grid: "bg-editorial-grid",
  dots: "bg-dot-matrix",
};

const SPACING_CLASSES = {
  default: "section-pad",
  compact: "section-pad-compact",
  none: "",
};

/**
 * Semantic page section wrapper providing alternating light editorial surfaces,
 * subtle CSS textures, fluid vertical rhythm, and anchor scroll margin.
 */
export function Section({
  id,
  children,
  surface = "ivory",
  texture = "none",
  spacing = "default",
  bordered = false,
  className,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "scroll-mt-20",
        SURFACE_CLASSES[surface],
        TEXTURE_CLASSES[texture],
        SPACING_CLASSES[spacing],
        bordered && "border-y border-sand-border",
        className
      )}
    >
      {children}
    </section>
  );
}
