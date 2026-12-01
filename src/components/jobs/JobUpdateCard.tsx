import Link from "next/link";
import { ArrowRight, CalendarClock, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { JobUpdateItem } from "@/lib/content/schemas";
import {
  formatDisplayDate,
  getJobStatus,
  getJobStatusLabel,
} from "@/lib/utils/dates";

interface JobUpdateCardProps {
  job: JobUpdateItem;
}

export function JobUpdateCard({ job }: JobUpdateCardProps) {
  const status = getJobStatus(job.applicationDeadline, job.statusOverride);
  const statusLabel = getJobStatusLabel(status);

  return (
    <article className="surface-paper card-interactive flex h-full flex-col justify-between rounded-xl p-5 sm:p-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={status}>{statusLabel}</Badge>
          <span className="type-meta">{job.category}</span>
        </div>

        <h3 className="type-h3">
          <Link href={`/jobs/${job.slug}/`} className="hover:text-primary">
            {job.title}
          </Link>
        </h3>

        <p className="flex items-start gap-2 text-xs font-medium text-ink-muted">
          <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
          <span>{job.organization}</span>
        </p>

        <p className="type-body text-sm text-ink-muted">{job.academySummary}</p>
      </div>

      <div className="mt-5 space-y-3 border-t border-sand-border pt-4">
        <div className="tabular-nums-data flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-saffron-ink" aria-hidden="true" />
            Deadline:{" "}
            <strong className="text-navy">
              {formatDisplayDate(job.applicationDeadline)}
            </strong>
          </span>
          <span>Vacancies: {job.vacancies}</span>
        </div>

        <Link
          href={`/jobs/${job.slug}/`}
          className="touch-target-y inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
        >
          <span>Read Notification Details</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
