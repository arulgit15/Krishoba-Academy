import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppCTA } from "@/components/contact/WhatsAppCTA";
import type { JobUpdateItem, SiteSettings } from "@/lib/content/schemas";
import { formatDisplayDate, getJobStatus, getJobStatusLabel } from "@/lib/utils/dates";

interface HeroSectionProps {
  site: SiteSettings;
  latestJob?: JobUpdateItem;
}

const EXAM_TRACKS = [
  { label: "Group I", href: "/courses/tnpsc-group-1/" },
  { label: "Group II / IIA", href: "/courses/tnpsc-group-2-2a/" },
  { label: "Group IV & VAO", href: "/courses/tnpsc-group-4-vao/" },
  { label: "TNUSRB SI", href: "/courses/tnusrb-si-police/" },
] as const;

export function HeroSection({ site, latestJob }: HeroSectionProps) {
  const jobStatus = latestJob
    ? getJobStatus(latestJob.applicationDeadline, latestJob.statusOverride)
    : null;

  return (
    <section className="bg-editorial-grid relative overflow-hidden border-b border-sand-border bg-ivory py-10 sm:py-14 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-saffron/12 blur-3xl"
      />

      <Container width="wide">
        <div className="grid grid-safe items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-academic-border bg-academic-tint px-3.5 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-saffron-ink" aria-hidden="true" />
              <span>500K+ YouTube Community • Tamil Nadu Exam Prep</span>
            </div>

            <div className="space-y-3">
              <h1 className="type-display">
                Disciplined Guidance for{" "}
                <span className="text-accent-serif word-underline-saffron inline-block">
                  TNPSC &amp; Govt Exams
                </span>
              </h1>
              <p className="tamil-text text-base font-semibold text-navy-soft sm:text-lg">
                {site.academyNameTamil} —{" "}
                <span className="word-highlight">குரூப் 1, 2, 2A, 4 &amp; VAO</span>{" "}
                மற்றும் காவலர் தேர்வுகளுக்கான நேர்த்தியான பயிற்சி
              </p>
            </div>

            <p className="type-body max-w-xl text-ink-muted">
              Led by Founder{" "}
              <strong className="font-bold text-navy">
                S. Krishnan (MCA, M.Phil.)
              </strong>{" "}
              and <strong className="font-bold text-navy">Shoba</strong>,
              Krishoba Academy helps urban, rural, and working aspirants master
              General Studies, GK, Tamil, and English through{" "}
              <span className="word-highlight">fun shortcuts</span> and{" "}
              <span className="word-highlight">timed test series</span>.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <WhatsAppCTA
                phoneDigits={site.whatsappNumber}
                message={site.whatsappDefaultMessage}
                label="Enquire on WhatsApp"
                size="lg"
                context="hero"
              />
              <ButtonLink href="/courses/" variant="secondary" size="lg">
                <span>Explore Courses</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            {/* Trust Strip */}
            <ul className="grid grid-cols-1 gap-2 pt-1 text-xs font-medium text-ink sm:grid-cols-3 sm:text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-ink" aria-hidden="true" />
                <span>Fun Memory Shortcuts</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-ink" aria-hidden="true" />
                <span>PYQ Marathon Tests</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-ink" aria-hidden="true" />
                <span>Verified Job Alerts</span>
              </li>
            </ul>
          </div>

          {/* Right Visual Dual-Educator Showcase Composition */}
          <div className="lg:col-span-6">
            <div className="surface-paper bg-dot-matrix relative rounded-2xl p-4 sm:p-6">
              {/* Floating Community Pill */}
              <div className="ambient-float mb-3 inline-flex items-center gap-2 rounded-full border border-saffron/45 bg-saffron-soft px-3 py-1 text-xs font-bold text-saffron-ink shadow-xs">
                <span>WE BECOME WHAT WE THINK ABOUT</span>
              </div>

              {/* Dual Portrait Frame */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <Link
                  href="/faculty/s-krishnan/"
                  className="group overflow-hidden rounded-xl border border-sand-border bg-ivory transition-shadow hover:shadow-[var(--shadow-card)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-sand">
                    <Image
                      src="/images/faculty/krishnan-sir.png"
                      alt="S. Krishnan — Founder, Krishoba Academy"
                      width={400}
                      height={300}
                      priority
                      className="media-reveal-img h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-2.5 sm:p-3">
                    <p className="truncate text-xs font-bold text-navy sm:text-sm">
                      S. Krishnan
                    </p>
                    <p className="truncate text-[11px] font-medium text-primary sm:text-xs">
                      Founder • GS &amp; Maths
                    </p>
                  </div>
                </Link>

                <Link
                  href="/faculty/shoba-mam/"
                  className="group overflow-hidden rounded-xl border border-sand-border bg-ivory transition-shadow hover:shadow-[var(--shadow-card)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-sand">
                    <Image
                      src="/images/faculty/shoba-mam.png"
                      alt="Shoba — Senior Educator for GK and English"
                      width={400}
                      height={300}
                      priority
                      className="media-reveal-img h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-2.5 sm:p-3">
                    <p className="truncate text-xs font-bold text-navy sm:text-sm">
                      Shoba
                    </p>
                    <p className="truncate text-[11px] font-medium text-primary sm:text-xs">
                      Senior Faculty • GK &amp; English
                    </p>
                  </div>
                </Link>
              </div>

              {/* Compact Quick Exam Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {EXAM_TRACKS.map((track) => (
                  <Link
                    key={track.href}
                    href={track.href}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-sand-border bg-ivory px-3 text-xs font-semibold text-navy transition-colors hover:border-primary/40 hover:bg-academic-tint"
                  >
                    <span>{track.label}</span>
                    <ArrowRight className="h-3 w-3 text-primary" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              {/* Latest Active Notice Strip */}
              {latestJob && jobStatus ? (
                <div className="mt-4 flex flex-col gap-2 rounded-xl border border-academic-border bg-academic-tint p-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Badge variant={jobStatus}>
                        {getJobStatusLabel(jobStatus)}
                      </Badge>
                      <span className="tabular-nums-data inline-flex items-center gap-1 text-xs text-ink-muted">
                        <CalendarClock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {formatDisplayDate(latestJob.applicationDeadline)}
                      </span>
                    </div>
                    <p className="truncate text-xs font-bold text-navy sm:text-sm">
                      <Link href={`/jobs/${latestJob.slug}/`} className="hover:text-primary">
                        {latestJob.title}
                      </Link>
                    </p>
                  </div>
                  <Link
                    href="/jobs/"
                    className="shrink-0 text-xs font-semibold text-primary hover:underline"
                  >
                    All Jobs →
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
