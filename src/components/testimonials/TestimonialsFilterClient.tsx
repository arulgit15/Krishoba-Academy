"use client";

import { useState } from "react";
import { ResponsiveGrid } from "@/components/layout/ResponsiveGrid";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { EmptyState } from "@/components/ui/States";
import type { TestimonialItem } from "@/lib/content/schemas";
import { cn } from "@/lib/utils/cn";

const PLATFORM_FILTERS = [
  { id: "all", label: "All Platforms" },
  { id: "youtube", label: "YouTube Videos" },
  { id: "instagram", label: "Instagram Reels" },
] as const;

interface TestimonialsFilterClientProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsFilterClient({
  testimonials,
}: TestimonialsFilterClientProps) {
  const [platform, setPlatform] =
    useState<(typeof PLATFORM_FILTERS)[number]["id"]>("all");

  const filtered =
    platform === "all"
      ? testimonials
      : testimonials.filter((item) => item.platform === platform);

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Filter video testimonials by platform"
        className="flex flex-wrap gap-2"
      >
        {PLATFORM_FILTERS.map((filter) => {
          const active = platform === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setPlatform(filter.id)}
              className={cn(
                "touch-target-y rounded-full border px-4 text-sm font-semibold transition-colors",
                active
                  ? "border-primary bg-primary text-paper"
                  : "border-sand-border bg-paper text-navy hover:bg-sand"
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No testimonials for this filter"
          description="Select All Platforms to view available student stories."
        />
      ) : (
        <ResponsiveGrid columns={3} gap="md">
          {filtered.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </ResponsiveGrid>
      )}
    </div>
  );
}
