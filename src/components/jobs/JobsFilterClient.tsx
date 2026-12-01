"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { JobUpdateCard } from "@/components/jobs/JobUpdateCard";
import { ResponsiveGrid } from "@/components/layout/ResponsiveGrid";
import { EmptyState } from "@/components/ui/States";
import type { JobUpdateItem } from "@/lib/content/schemas";
import { getJobStatus } from "@/lib/utils/dates";
import { cn } from "@/lib/utils/cn";

const JOB_CATEGORIES = [
  "All",
  "TNPSC Group Services",
  "TNPSC Technical & Departmental",
  "TNUSRB Police & SI",
  "TRB / TET Teaching",
  "Other TN Govt",
] as const;

type SortOption = "published-desc" | "deadline-asc";
type StatusFilter = "all" | "active" | "expired";

interface JobsFilterClientProps {
  jobs: JobUpdateItem[];
}

export function JobsFilterClient({ jobs }: JobsFilterClientProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] =
    useState<(typeof JOB_CATEGORIES)[number]>("All");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("published-desc");

  const filteredJobs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matches = jobs.filter((job) => {
      if (category !== "All" && job.category !== category) {
        return false;
      }

      const computedStatus = getJobStatus(
        job.applicationDeadline,
        job.statusOverride
      );
      if (statusFilter === "active" && computedStatus === "expired") {
        return false;
      }
      if (statusFilter === "expired" && computedStatus !== "expired") {
        return false;
      }

      if (!normalizedQuery) return true;
      return (
        job.title.toLowerCase().includes(normalizedQuery) ||
        job.organization.toLowerCase().includes(normalizedQuery) ||
        job.academySummary.toLowerCase().includes(normalizedQuery)
      );
    });

    return [...matches].sort((a, b) => {
      if (sortBy === "deadline-asc") {
        return a.applicationDeadline.localeCompare(b.applicationDeadline);
      }
      return b.publishedDate.localeCompare(a.publishedDate);
    });
  }, [jobs, query, category, statusFilter, sortBy]);

  return (
    <div className="space-y-6">
      {/* Search & Controls */}
      <div className="surface-paper rounded-2xl p-4 sm:p-5">
        <div className="grid grid-safe gap-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <label htmlFor="job-search" className="type-meta block pb-1.5 text-navy">
              Search Notifications
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="job-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search TNPSC Group, TNUSRB, organization..."
                className="touch-target-y w-full rounded-lg border border-sand-border bg-ivory pr-3.5 pl-10 text-sm text-navy placeholder:text-ink-subtle"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="job-status-filter" className="type-meta block pb-1.5 text-navy">
              Status
            </label>
            <select
              id="job-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="touch-target-y w-full rounded-lg border border-sand-border bg-ivory px-3 text-sm text-navy"
            >
              <option value="all">All Notifications</option>
              <option value="active">Open / Active Only</option>
              <option value="expired">Closed / Archived</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="job-sort" className="type-meta block pb-1.5 text-navy">
              Sort By
            </label>
            <select
              id="job-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="touch-target-y w-full rounded-lg border border-sand-border bg-ivory px-3 text-sm text-navy"
            >
              <option value="published-desc">Latest Published</option>
              <option value="deadline-asc">Earliest Deadline</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div
          role="tablist"
          aria-label="Filter jobs by recruitment category"
          className="mt-4 flex flex-wrap gap-2 border-t border-sand-border pt-4"
        >
          {JOB_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  "touch-target-y rounded-full border px-3.5 text-xs font-semibold transition-colors sm:text-sm",
                  active
                    ? "border-primary bg-primary text-paper"
                    : "border-sand-border bg-ivory text-navy hover:bg-sand"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filteredJobs.length === 0 ? (
        <EmptyState
          title="No matching job updates found"
          description="Try clearing your search keyword or switching to All Notifications."
        />
      ) : (
        <ResponsiveGrid columns={3} gap="md">
          {filteredJobs.map((job) => (
            <JobUpdateCard key={job.slug} job={job} />
          ))}
        </ResponsiveGrid>
      )}
    </div>
  );
}
