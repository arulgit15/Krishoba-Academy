import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildCourseJsonLd,
  buildFaqJsonLd,
} from "@/lib/seo/schema";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Layers,
  Users,
} from "lucide-react";
import { AnalyticsPageEvent } from "@/components/analytics/AnalyticsPageEvent";
import { WhatsAppCTA } from "@/components/contact/WhatsAppCTA";
import { CourseCard } from "@/components/courses/CourseCard";
import { JobUpdateCard } from "@/components/jobs/JobUpdateCard";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ResponsiveGrid } from "@/components/layout/ResponsiveGrid";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { CTABlock } from "@/components/ui/CTABlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getAllCourses,
  getAllJobUpdates,
  getCourseBySlug,
  getSiteSettings,
} from "@/lib/content/repository";

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCourses().map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    return { title: "Course Not Found" };
  }
  return buildPageMetadata({
    title: course.title,
    description: course.shortSummary,
    path: `/courses/${course.slug}/`,
  });
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const site = getSiteSettings();
  const relatedCourses = getAllCourses()
    .filter((c) => c.slug !== course.slug)
    .slice(0, 2);
  const latestJobs = getAllJobUpdates().slice(0, 2);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses/" },
    { label: course.title },
  ] as const;

  return (
    <SiteLayoutShell>
      <AnalyticsPageEvent
        eventName="course_view"
        params={{ course_slug: course.slug, category: course.category }}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd(
          site,
          breadcrumbs,
          `/courses/${course.slug}/`
        )}
      />
      <JsonLd data={buildCourseJsonLd(site, course)} />
      {course.faqs.length > 0 ? <JsonLd data={buildFaqJsonLd(course.faqs)} /> : null}
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow={course.category}
        title={course.title}
        tamilSubtitle={course.tamilTitle}
        description={course.shortSummary}
      />

      <Section surface="paper" bordered>
        <Container width="wide">
          <div className="grid grid-safe gap-8 lg:grid-cols-12">
            {/* Main Curriculum & Approach */}
            <div className="space-y-8 lg:col-span-8">
              <div className="surface-paper rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Users className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h2 className="type-h3">Who Should Join</h2>
                </div>
                <p className="type-body mt-3 text-ink-muted">
                  {course.targetAudience}
                </p>
              </div>

              <div className="surface-paper rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h2 className="type-h3">Core Subjects &amp; Syllabus Focus</h2>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {course.subjects.map((subject) => (
                    <li
                      key={subject}
                      className="flex items-start gap-2.5 rounded-lg border border-sand-border bg-ivory p-3.5 text-sm font-medium text-navy"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-ink"
                        aria-hidden="true"
                      />
                      <span>{subject}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-paper bg-notebook-ruled rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h2 className="type-h3">Krishoba Preparation Approach</h2>
                </div>
                <ul className="mt-4 space-y-3">
                  {course.preparationApproach.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-saffron" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {course.faqs.length > 0 ? (
                <div className="space-y-4">
                  <h2 className="type-h2">Course FAQs</h2>
                  <Accordion items={course.faqs} />
                </div>
              ) : null}
            </div>

            {/* Sidebar Summary & Direct WhatsApp */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="surface-academic-tint rounded-2xl border p-6">
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-primary" aria-hidden="true" />
                  <h2 className="type-h3">Exam Pattern Highlights</h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-ink">
                  {course.examPatternHighlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-academic-border bg-paper px-3.5 py-2.5 font-medium text-navy"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-academic-border pt-4">
                  <p className="text-xs font-bold tracking-wider text-navy uppercase">
                    Available Modes
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {course.batchModes.map((mode) => (
                      <Badge key={mode} variant="saffron">
                        {mode}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <WhatsAppCTA
                    phoneDigits={site.whatsappNumber}
                    message={`Hello Krishoba Academy, I want batch details and syllabus guidance for ${course.title}.`}
                    label={`Enquire for ${course.title.split(" ")[0]} Batch`}
                    size="lg"
                    className="w-full"
                  />
                </div>
              </div>

              <Link
                href="/courses/"
                className="touch-target-y inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Courses</span>
              </Link>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Related Courses & Job Alerts */}
      <Section surface="sand" bordered>
        <Container width="wide">
          <SectionHeading
            eyebrow="Related Pathways"
            title="Other Exam Programs & Active Notifications"
          />
          <ResponsiveGrid columns={2} gap="md">
            {relatedCourses.map((item) => (
              <CourseCard key={item.slug} course={item} />
            ))}
          </ResponsiveGrid>
          {latestJobs.length > 0 ? (
            <div className="mt-8">
              <h3 className="type-h3 mb-4">Latest TNPSC &amp; Govt Job Alerts</h3>
              <ResponsiveGrid columns={2} gap="md">
                {latestJobs.map((job) => (
                  <JobUpdateCard key={job.slug} job={job} />
                ))}
              </ResponsiveGrid>
            </div>
          ) : null}
        </Container>
      </Section>

      <CTABlock
        site={site}
        customMessage={`Hello Krishoba Academy, please share schedule and admission details for ${course.title}.`}
      />
    </SiteLayoutShell>
  );
}
