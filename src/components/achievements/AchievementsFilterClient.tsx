"use client";

import { useState } from "react";
import { AchievementCard } from "@/components/achievements/AchievementCard";
import { ResponsiveGrid } from "@/components/layout/ResponsiveGrid";
import { EmptyState } from "@/components/ui/States";
import type { AchievementItem } from "@/lib/content/schemas";
import { cn } from "@/lib/utils/cn";

const CATEGORIES = [
  "All",
  "Rank Holder",
  "Selection Milestone",
  "Academy Milestone",
] as const;

interface AchievementsFilterClientProps {
  achievements: AchievementItem[];
}

export function AchievementsFilterClient({
  achievements,
}: AchievementsFilterClientProps) {
  const [selected, setSelected] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    selected === "All"
      ? achievements
      : achievements.filter((item) => item.category === selected);

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Filter achievements by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={cn(
                "touch-target-y rounded-full border px-4 text-sm font-semibold transition-colors",
                active
                  ? "border-primary bg-primary text-paper"
                  : "border-sand-border bg-paper text-navy hover:bg-sand"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No achievements in this category yet"
          description="Try selecting All to view all verified results and milestones."
        />
      ) : (
        <ResponsiveGrid columns={3} gap="md">
          {filtered.map((item) => (
            <AchievementCard key={item.id} achievement={item} />
          ))}
        </ResponsiveGrid>
      )}
    </div>
  );
}
