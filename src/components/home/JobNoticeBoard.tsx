import Link from "next/link";
import { ArrowRight, Building2, CalendarClock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { JobUpdateItem } from "@/lib/content/schemas";
import {
  formatDisplayDate,
  getJobStatus,
  getJobStatusLabel,
} from "@/lib/utils/dates";

interface JobNoticeBoardProps {
  jobs: JobUpdateItem[];
}

export function JobNoticeBoard({ jobs }: JobNoticeBoardProps) {
  return (
    <Section id="job-updates" surface="sand" bordered>
      <Container width="wide">
        <SectionHeading
          eyebrow="TNPSC & TN Govt Alerts"
          title={
            <>
              Latest{" "}
              <span className="text-accent-serif word-underline-saffron">
                Job Notifications
              </span>{" "}
              &amp; Deadlines
            </>
          }
          description="Quick-scan recruitment board with deadlines and direct links to official government portals."
          actionHref="/jobs/"
          actionLabel="Browse All Job Updates"
        />

        <div className="surface-paper divide-y divide-sand-border overflow-hidden rounded-2xl">
          {jobs.map((job) => {
            const status = getJobStatus(
              job.applicationDeadline,
              job.statusOverride
            );
            const statusLabel = getJobStatusLabel(status);

            return (
              <article
                key={job.slug}
                className="flex flex-col gap-3 p-4 transition-colors hover:bg-ivory/75 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-5"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={status}>{statusLabel}</Badge>
                    <span className="type-meta">{job.category}</span>
                  </div>
                  <h3 className="type-h3 text-base sm:text-lg">
                    <Link
                      href={`/jobs/${job.slug}/`}
                      className="hover:text-primary"
                    >
                      {job.title}
                    </Link>
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs text-ink-muted">
                    <Building2 className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate">{job.organization}</span>
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-sand-border pt-2.5 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                  <span className="tabular-nums-data inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                    <CalendarClock className="h-3.5 w-3.5 text-saffron-ink" aria-hidden="true" />
                    Deadline:{" "}
                    <strong className="text-navy">
                      {formatDisplayDate(job.applicationDeadline)}
                    </strong>
                  </span>
                  <Link
                    href={`/jobs/${job.slug}/`}
                    className="touch-target-y inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
