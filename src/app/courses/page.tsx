import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/schema";
import { CourseCard } from "@/components/courses/CourseCard";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ResponsiveGrid } from "@/components/layout/ResponsiveGrid";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { Reveal } from "@/components/motion/Reveal";
import { CTABlock } from "@/components/ui/CTABlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAllCourses, getSiteSettings } from "@/lib/content/repository";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Courses & Exams — TNPSC, TNUSRB & TET Coaching",
    description:
      "Explore Krishoba Academy courses for TNPSC Group I, Group II & IIA, Group IV & VAO, TNUSRB SI/Police, and TNTET/TRB examinations.",
    path: "/courses/",
  });
}

export default function CoursesOverviewPage() {
  const site = getSiteSettings();
  const courses = getAllCourses();
  const tnpscCourses = courses.filter((c) => c.category === "TNPSC");
  const otherCourses = courses.filter((c) => c.category !== "TNPSC");
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Courses & Exams" },
  ] as const;

  return (
    <SiteLayoutShell>
      <JsonLd data={buildBreadcrumbJsonLd(site, breadcrumbs, "/courses/")} />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Courses & Exam Programs"
        title="Exam-Specific Preparation Pathways"
        tamilSubtitle="TNPSC குரூப் 1, 2, 2A, 4 & VAO, காவலர் மற்றும் ஆசிரியர் தேர்வுப் பயிற்சிகள்"
        description="Each program at Krishoba Academy is organized around official syllabus blueprints, bilingual revision notes, and regular test evaluation."
      />

      <Section surface="ivory">
        <Container width="wide">
          <SectionHeading
            eyebrow="TNPSC Combined Civil Services"
            title="Group I, Group II/IIA & Group IV / VAO"
            description="Select an examination below to review covered subjects, exam stages, and our preparation approach."
          />
          <ResponsiveGrid columns={3} gap="md">
            {tnpscCourses.map((course, idx) => (
              <Reveal key={course.slug} delayMs={idx * 70}>
                <CourseCard course={course} />
              </Reveal>
            ))}
          </ResponsiveGrid>
        </Container>
      </Section>

      {otherCourses.length > 0 ? (
        <Section surface="sand" bordered>
          <Container width="wide">
            <SectionHeading
              eyebrow="Uniformed & Teaching Services"
              title="TNUSRB Police / SI & TNTET / TRB Programs"
              description="Specialized written-test and subject-pedagogy tracks tailored to Tamil Nadu state boards."
            />
            <ResponsiveGrid columns={2} gap="md">
              {otherCourses.map((course, idx) => (
                <Reveal key={course.slug} delayMs={idx * 70}>
                  <CourseCard course={course} />
                </Reveal>
              ))}
            </ResponsiveGrid>
          </Container>
        </Section>
      ) : null}

      <CTABlock
        site={site}
        title="Not Sure Which Batch Fits Your Eligibility?"
        description="Message Krishoba Academy on WhatsApp with your educational qualification and target exam for personalized batch guidance."
      />
    </SiteLayoutShell>
  );
}
