import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo/schema";
import {
  BookOpenCheck,
  Compass,
  Eye,
  GraduationCap,
  History,
  Target,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ResponsiveGrid } from "@/components/layout/ResponsiveGrid";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { Reveal } from "@/components/motion/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { CTABlock } from "@/components/ui/CTABlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSiteSettings } from "@/lib/content/repository";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "About Krishoba Academy",
    description:
      "Learn about Krishoba Academy's mission, vision, teaching philosophy, and structured preparation approach for TNPSC & Tamil Nadu competitive exams.",
    path: "/about/",
  });
}

const PREPARATION_STAGES = [
  {
    step: "01",
    title: "Samacheer Kalvi Concept Grounding",
    description:
      "Every unit begins from core state-board fundamentals before advancing into TNPSC analytical & assertion-reasoning questions.",
  },
  {
    step: "02",
    title: "Bilingual Notes & Micro-Summaries",
    description:
      "Concise English and Tamil revision handouts structured around official syllabus headings to save hours of scattered reading.",
  },
  {
    step: "03",
    title: "Unit Tests & OMR Accuracy Drills",
    description:
      "Frequent timed tests train aspirants to eliminate careless mistakes and build exam-hall stamina across all subjects.",
  },
  {
    step: "04",
    title: "Mains Evaluation & Doubt Mentorship",
    description:
      "For descriptive Group I and Group II/IIA papers, mentors review structure, clarity, and factual presentation.",
  },
] as const;

export default function AboutPage() {
  const site = getSiteSettings();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About Academy" },
  ] as const;

  return (
    <SiteLayoutShell>
      <JsonLd data={buildBreadcrumbJsonLd(site, breadcrumbs, "/about/")} />
      <JsonLd data={buildFaqJsonLd(site.faqs)} />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="About Krishoba Academy"
        title="Guided Preparation Built on Consistency & Academic Trust"
        tamilSubtitle={site.academyNameTamil}
        description="Dedicated to helping Tamil Nadu competitive exam aspirants turn scattered effort into structured daily progress."
      />

      {/* Mission, Vision & Teaching Philosophy */}
      <Section surface="paper" bordered>
        <Container width="wide">
          <ResponsiveGrid columns={3} gap="md">
            <Reveal delayMs={0}>
              <article className="surface-paper card-interactive flex h-full flex-col rounded-xl p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-academic-tint text-primary">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="type-h3 mt-4">Our Mission</h2>
                <p className="type-body mt-2 text-sm text-ink-muted">
                  To deliver clear, syllabus-faithful coaching and honest
                  guidance so aspirants from every background across Tamil Nadu
                  can prepare systematically for public service examinations.
                </p>
              </article>
            </Reveal>

            <Reveal delayMs={80}>
              <article className="surface-paper card-interactive flex h-full flex-col rounded-xl p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-soft text-saffron-ink">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="type-h3 mt-4">Our Vision</h2>
                <p className="type-body mt-2 text-sm text-ink-muted">
                  To be recognized as a student-first, high-integrity
                  educational institution known for disciplined preparation,
                  bilingual accessibility, and verifiable student outcomes.
                </p>
              </article>
            </Reveal>

            <Reveal delayMs={160}>
              <article className="surface-paper card-interactive bg-notebook-ruled flex h-full flex-col rounded-xl p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal-ink">
                  <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="type-h3 mt-4">Teaching Philosophy</h2>
                <p className="type-body mt-2 text-sm text-ink-muted">
                  Concept clarity precedes memorization. We focus on deep
                  reading of prescribed textbooks, repetitive revision cycles,
                  and realistic test feedback rather than shortcuts.
                </p>
              </article>
            </Reveal>
          </ResponsiveGrid>
        </Container>
      </Section>

      {/* Preparation Approach */}
      <Section surface="sand" bordered>
        <Container width="wide">
          <SectionHeading
            eyebrow="Preparation Methodology"
            title="How Students Progress at Krishoba Academy"
            description="A four-stage study cycle designed to keep aspirants consistent from notification release through final selection."
          />

          <ResponsiveGrid columns={4} gap="md">
            {PREPARATION_STAGES.map((stage, idx) => (
              <Reveal key={stage.step} delayMs={idx * 70}>
                <article className="surface-paper card-interactive flex h-full flex-col rounded-xl p-5 sm:p-6">
                  <span className="tabular-nums-data font-display text-2xl font-bold text-primary">
                    {stage.step}
                  </span>
                  <h3 className="type-h3 mt-3">{stage.title}</h3>
                  <p className="type-body mt-2 text-sm text-ink-muted">
                    {stage.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </ResponsiveGrid>
        </Container>
      </Section>

      {/* Academy History & Differentiators */}
      <Section surface="ivory">
        <Container width="wide">
          <div className="grid grid-safe gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="surface-academic-tint rounded-2xl border p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-paper text-primary">
                    <History className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <Badge variant="academic">Chennai • E-Learning</Badge>
                </div>

                <h2 className="type-h2 mt-4">Academy Journey &amp; Roots</h2>
                <p className="type-body mt-3 text-sm text-ink-muted">
                  Founded by <strong>S. Krishnan (MCA, M.Phil.)</strong> in
                  Chennai, Tamil Nadu, Krishoba Academy was created as an
                  e-learning initiative to reach both urban and rural aspirants—supporting
                  working professionals, homemakers, and full-time students who
                  cannot attend daily physical coaching centers.
                </p>
                <p className="type-body mt-2.5 text-sm text-ink-muted">
                  Today, the academy&apos;s YouTube community (
                  <strong className="text-navy">500K+ subscribers</strong>) is
                  known for fun memory shortcuts, PYQ marathons, and fear-free
                  timed test preparation.{" "}
                  <span className="text-saffron-ink">
                    [VERIFY: Founding year &amp; physical branch details if
                    applicable]
                  </span>
                </p>

                <div className="mt-5 rounded-xl border border-academic-border bg-paper p-4 text-xs text-ink-muted">
                  <p className="font-semibold text-navy">
                    Base &amp; Counselling Desk
                  </p>
                  <p className="mt-1">
                    {site.addressLine}, {site.districtState}
                  </p>
                  <p className="mt-1">Phone / WhatsApp: {site.phoneDisplay}</p>
                  <p className="mt-1">Hours: {site.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <span className="type-eyebrow block">What Sets Us Apart</span>
              <h2 className="type-h2">Genuine Academic Differentiators</h2>
              <div className="grid grid-safe gap-4 sm:grid-cols-2">
                {site.differentiators.map((item) => (
                  <article
                    key={item.title}
                    className="surface-paper rounded-xl p-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <Compass className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <h3 className="text-base font-bold text-navy">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQs */}
      <Section surface="sand" bordered>
        <Container width="narrow">
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            description="Key details about our coaching medium, exam focus, and official TNPSC notification policy."
            align="center"
          />
          <Accordion items={site.faqs} />
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-ink-muted">
            <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Have a batch-specific question? Reach us directly below.</span>
          </div>
        </Container>
      </Section>

      <CTABlock site={site} />
    </SiteLayoutShell>
  );
}
