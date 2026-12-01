import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildJobArticleJsonLd,
} from "@/lib/seo/schema";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { AnalyticsPageEvent } from "@/components/analytics/AnalyticsPageEvent";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { JobUpdateCard } from "@/components/jobs/JobUpdateCard";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ResponsiveGrid } from "@/components/layout/ResponsiveGrid";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { CTABlock } from "@/components/ui/CTABlock";
import {
  getAllJobUpdates,
  getJobUpdateBySlug,
  getRelatedJobUpdates,
  getSiteSettings,
} from "@/lib/content/repository";
import {
  formatDisplayDate,
  getJobStatus,
  getJobStatusLabel,
} from "@/lib/utils/dates";

interface JobDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllJobUpdates().map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: JobDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobUpdateBySlug(slug);
  if (!job) return { title: "Job Notification Not Found" };
  return buildPageMetadata({
    title: job.title,
    description: `${job.organization} — ${job.academySummary}`,
    path: `/jobs/${job.slug}/`,
  });
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params;
  const job = getJobUpdateBySlug(slug);
  if (!job) notFound();

  const site = getSiteSettings();
  const status = getJobStatus(job.applicationDeadline, job.statusOverride);
  const statusLabel = getJobStatusLabel(status);
  const isExpired = status === "expired";
  const relatedJobs = getRelatedJobUpdates(job.slug, 2);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Job Updates", href: "/jobs/" },
    { label: job.title },
  ] as const;

  return (
    <SiteLayoutShell>
      <AnalyticsPageEvent
        eventName="job_view"
        params={{ job_slug: job.slug, category: job.category, status }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd(site, breadcrumbs, `/jobs/${job.slug}/`)}
      />
      <JsonLd data={buildJobArticleJsonLd(site, job)} />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow={`${job.category} • ${statusLabel}`}
        title={job.title}
        description={job.organization}
      />

      <Section surface="paper" bordered>
        <Container width="wide">
          {/* Responsible Expired Notification Banner */}
          {isExpired ? (
            <div
              role="status"
              className="mb-8 flex items-start gap-3 rounded-xl border border-status-closing-ink/30 bg-status-closing-bg p-4 text-sm text-status-closing-ink"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">
                  Application Window Closed ({formatDisplayDate(job.applicationDeadline)})
                </p>
                <p className="mt-1 text-ink">
                  This recruitment deadline has passed. Kept online strictly for
                  syllabus and archive reference—please check the official{" "}
                  <a
                    href={job.officialNotificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary underline"
                  >
                    {job.sourceName}
                  </a>{" "}
                  portal for current active notices.
                </p>
              </div>
            </div>
          ) : null}

          {job.isSamplePlaceholder ? (
            <div className="mb-8 flex items-start gap-3 rounded-xl border border-saffron/45 bg-saffron-soft p-4 text-sm text-saffron-ink">
              <FileText className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>
                <strong>Sample Template Entry:</strong> Replace this template
                with verified TNPSC / government notification data via{" "}
                <code>/admin</code> before public release.
              </p>
            </div>
          ) : null}

          <div className="grid grid-safe gap-8 lg:grid-cols-12">
            {/* Main Editorial Breakdown */}
            <div className="space-y-6 lg:col-span-8">
              {/* Academy Summary vs Official Info */}
              <article className="surface-paper rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="academic">Academy Summary</Badge>
                  <span className="type-meta tabular-nums-data">
                    Last Verified: {formatDisplayDate(job.lastVerifiedDate)}
                  </span>
                </div>
                <h2 className="type-h2 mt-3">Notification Overview</h2>
                <p className="type-body mt-2.5 text-ink-muted">
                  {job.academySummary}
                </p>
              </article>

              {/* Official Details Table */}
              <article className="surface-paper rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="teal">Official Circular Parameters</Badge>
                  <span className="type-meta">Source: {job.sourceName}</span>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-sand-border bg-ivory p-4">
                    <dt className="text-xs font-bold text-navy uppercase">
                      Organization
                    </dt>
                    <dd className="mt-1 flex items-start gap-2 text-sm text-ink">
                      <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{job.organization}</span>
                    </dd>
                  </div>

                  <div className="rounded-xl border border-sand-border bg-ivory p-4">
                    <dt className="text-xs font-bold text-navy uppercase">
                      Vacancies
                    </dt>
                    <dd className="tabular-nums-data mt-1 text-sm font-semibold text-navy">
                      {job.vacancies}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-sand-border bg-ivory p-4 sm:col-span-2">
                    <dt className="text-xs font-bold text-navy uppercase">
                      Eligibility &amp; Educational Qualification
                    </dt>
                    <dd className="mt-1 space-y-1.5 text-sm text-ink">
                      <p>{job.eligibilitySummary}</p>
                      <p className="text-ink-muted">
                        <strong>Qualification:</strong>{" "}
                        {job.educationalQualification}
                      </p>
                    </dd>
                  </div>

                  <div className="rounded-xl border border-sand-border bg-ivory p-4">
                    <dt className="text-xs font-bold text-navy uppercase">
                      Age Criteria
                    </dt>
                    <dd className="mt-1 text-sm text-ink">{job.ageCriteria}</dd>
                  </div>

                  <div className="rounded-xl border border-sand-border bg-ivory p-4">
                    <dt className="text-xs font-bold text-navy uppercase">
                      Application Fee
                    </dt>
                    <dd className="mt-1 text-sm text-ink">
                      {job.applicationFee}
                    </dd>
                  </div>
                </dl>
              </article>

              {/* Selection Process & How to Apply */}
              <article className="surface-paper rounded-2xl p-6 sm:p-8">
                <h2 className="type-h3">Selection Process</h2>
                <ul className="mt-3 space-y-2">
                  {job.selectionProcess.map((stage) => (
                    <li
                      key={stage}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink"
                        aria-hidden="true"
                      />
                      <span>{stage}</span>
                    </li>
                  ))}
                </ul>

                <h2 className="type-h3 mt-7 border-t border-sand-border pt-6">
                  How to Apply (Official Steps)
                </h2>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-ink-muted">
                  {job.howToApply.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            </div>

            {/* Sidebar: Important Dates & Official Links */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="surface-academic-tint rounded-2xl border p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-navy">
                    <CalendarClock className="h-4 w-4 text-primary" aria-hidden="true" />
                    Important Dates
                  </span>
                  <Badge variant={status}>{statusLabel}</Badge>
                </div>

                <ul className="tabular-nums-data mt-4 space-y-3">
                  {job.importantDates.map((d) => (
                    <li
                      key={d.label}
                      className="flex items-center justify-between gap-3 rounded-lg border border-academic-border bg-paper px-3.5 py-2.5 text-xs sm:text-sm"
                    >
                      <span className="text-ink-muted">{d.label}</span>
                      <strong className="shrink-0 text-navy">{d.date}</strong>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-3 border-t border-academic-border pt-5">
                  <div className="flex items-start gap-2 text-xs text-ink-muted">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      Verify all terms on the official government website before
                      applying.
                    </span>
                  </div>

                  <ButtonLink
                    href={job.officialNotificationUrl}
                    variant="secondary"
                    external
                    className="w-full"
                  >
                    <span>Official Notification</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>

                  <TrackedAnchor
                    href={job.officialApplyUrl}
                    external
                    eventName="job_official_apply_click"
                    eventParams={{ job_slug: job.slug }}
                    className="type-button btn-interactive touch-target-y flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm text-paper shadow-[var(--shadow-cta)] hover:bg-primary-hover"
                  >
                    <span>{isExpired ? "Official Portal" : "Official Apply Link"}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </TrackedAnchor>
                </div>
              </div>

              <Link
                href="/jobs/"
                className="touch-target-y inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Job Updates</span>
              </Link>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Related Notifications */}
      {relatedJobs.length > 0 ? (
        <Section surface="sand" bordered>
          <Container width="wide">
            <h2 className="type-h2 mb-6">More Recruitment Updates</h2>
            <ResponsiveGrid columns={2} gap="md">
              {relatedJobs.map((item) => (
                <JobUpdateCard key={item.slug} job={item} />
              ))}
            </ResponsiveGrid>
          </Container>
        </Section>
      ) : null}

      <CTABlock
        site={site}
        customMessage={`Hello Krishoba Academy, I would like preparation guidance for: ${job.title}`}
      />
    </SiteLayoutShell>
  );
}
