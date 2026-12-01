"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Layers } from "lucide-react";
import { WhatsAppCTA } from "@/components/contact/WhatsAppCTA";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import type { CourseItem } from "@/lib/content/schemas";
import { cn } from "@/lib/utils/cn";

interface CoursesShowcaseProps {
  courses: CourseItem[];
  whatsappNumber: string;
}

export function CoursesShowcase({
  courses,
  whatsappNumber,
}: CoursesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = courses[activeIndex] ?? courses[0];

  if (!selected) return null;

  return (
    <div className="grid grid-safe gap-6 lg:grid-cols-12">
      {/* Left Interactive Exam Selector */}
      <div
        role="tablist"
        aria-label="Select exam preparation track"
        className="flex flex-col gap-2.5 lg:col-span-5"
      >
        {courses.map((course, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={course.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "touch-target-y flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-200",
                isActive
                  ? "border-primary bg-paper shadow-[var(--shadow-card)] ring-1 ring-primary/20"
                  : "border-sand-border bg-ivory/80 hover:border-academic-border hover:bg-paper"
              )}
            >
              <div className="min-w-0">
                <span className="block text-[11px] font-bold tracking-wider text-primary uppercase">
                  {course.category}
                </span>
                <span className="block truncate font-display text-base font-bold text-navy sm:text-lg">
                  {course.title}
                </span>
              </div>
              <ArrowRight
                className={cn(
                  "h-4 w-4 shrink-0 transition-transform duration-200",
                  isActive ? "translate-x-0.5 text-primary" : "text-ink-subtle"
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}

        <div className="pt-1">
          <Link
            href="/courses/"
            className="touch-target-y inline-flex items-center gap-1.5 px-1 text-sm font-semibold text-primary hover:underline"
          >
            <span>Compare All {courses.length} Exam Programs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Right Active Course Panel */}
      <div
        key={selected.slug}
        role="tabpanel"
        className="animate-panel-in surface-paper bg-notebook-ruled flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="academic">{selected.category}</Badge>
            <div className="flex flex-wrap gap-1.5">
              {selected.batchModes.slice(0, 2).map((mode) => (
                <Badge key={mode} variant="saffron">
                  {mode}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="type-h2">{selected.title}</h3>
            {selected.tamilTitle ? (
              <p className="tamil-text mt-1 text-sm font-semibold text-primary">
                {selected.tamilTitle}
              </p>
            ) : null}
          </div>

          <p className="type-body text-sm text-ink-muted sm:text-base">
            {selected.shortSummary}
          </p>

          <div className="grid grid-safe gap-4 border-t border-sand-border pt-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-navy uppercase">
                <BookOpen className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Core Subjects
              </p>
              <ul className="space-y-1.5 text-xs text-ink sm:text-sm">
                {selected.subjects.slice(0, 4).map((subj) => (
                  <li key={subj} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-ink"
                      aria-hidden="true"
                    />
                    <span>{subj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-navy uppercase">
                <Layers className="h-3.5 w-3.5 text-saffron-ink" aria-hidden="true" />
                Exam Stages
              </p>
              <ul className="space-y-1.5 text-xs text-ink sm:text-sm">
                {selected.examPatternHighlights.map((stage) => (
                  <li
                    key={stage}
                    className="rounded-lg border border-sand-border bg-ivory px-3 py-1.5 font-medium text-navy"
                  >
                    {stage}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-sand-border pt-5 sm:flex-row sm:flex-wrap">
          <ButtonLink href={`/courses/${selected.slug}/`} variant="primary">
            <span>View Full Syllabus &amp; Approach</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <WhatsAppCTA
            phoneDigits={whatsappNumber}
            message={`Hello Krishoba Academy, please share batch details for ${selected.title}.`}
            label="Ask on WhatsApp"
            context={`courses_tab_${selected.slug}`}
          />
        </div>
      </div>
    </div>
  );
}
