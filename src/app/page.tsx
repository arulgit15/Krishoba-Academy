import type { Metadata } from "next";
import { FacultyCard } from "@/components/faculty/FacultyCard";
import { AcademyIntroSection } from "@/components/home/AcademyIntroSection";
import { AchievementsSpotlight } from "@/components/home/AchievementsSpotlight";
import { CoursesShowcase } from "@/components/home/CoursesShowcase";
import { HeroSection } from "@/components/home/HeroSection";
import { JobNoticeBoard } from "@/components/home/JobNoticeBoard";
import { WhyKrishobaSection } from "@/components/home/WhyKrishobaSection";
import { YouTubeLearningSection } from "@/components/home/YouTubeLearningSection";
import { Container } from "@/components/layout/Container";
import { ResponsiveGrid } from "@/components/layout/ResponsiveGrid";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { CTABlock } from "@/components/ui/CTABlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getAllCourses,
  getAllJobUpdates,
  getFeaturedAchievements,
  getFeaturedFaculty,
  getSiteSettings,
} from "@/lib/content/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildEducationalOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "@/lib/seo/schema";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Krishoba Academy | TNPSC & Tamil Nadu Competitive Exam Coaching",
    description:
      "Structured coaching and mentorship for TNPSC Group I, II, IIA, IV & VAO, TNUSRB SI/Police, and TET/TRB exams with verified TNPSC job updates.",
    path: "/",
  });
}

export default function HomePage() {
  const site = getSiteSettings();
  const allCourses = getAllCourses();
  const featuredFaculty = getFeaturedFaculty();
  const verifiedAchievement = getFeaturedAchievements().find((a) => a.verified);
  const latestJobs = getAllJobUpdates().slice(0, 4);

  return (
    <SiteLayoutShell>
      <JsonLd data={buildEducationalOrganizationJsonLd(site)} />
      <JsonLd data={buildWebSiteJsonLd(site)} />

      {/* 1. Editorial Dual-Educator Hero */}
      <HeroSection site={site} latestJob={latestJobs[0]} />

      {/* 2. Academy Introduction */}
      <AcademyIntroSection />

      {/* 3. Interactive Course / Exam Tabbed Showcase */}
      <Section id="courses" surface="ivory">
        <Container width="wide">
          <SectionHeading
            eyebrow="Courses & Exam Pathways"
            title={
              <>
                Select an Exam to Preview{" "}
                <span className="text-accent-serif word-underline-saffron">
                  Syllabus &amp; Stages
                </span>
              </>
            }
            description="Focused preparation aligned with official TNPSC, TNUSRB, and TRB blueprints across Tamil and English mediums."
            actionHref="/courses/"
            actionLabel="All Courses"
          />
          <CoursesShowcase
            courses={allCourses}
            whatsappNumber={site.whatsappNumber}
          />
        </Container>
      </Section>

      {/* 4. Why Krishoba Academy (Bento Layout) */}
      <WhyKrishobaSection differentiators={site.differentiators} />

      {/* 5. Founder & Core Faculty (Compact Horizontal Cards) */}
      <Section id="faculty" surface="ivory">
        <Container width="wide">
          <SectionHeading
            eyebrow="Academic Mentors"
            title={
              <>
                Founder &amp;{" "}
                <span className="text-accent-serif word-underline-saffron">
                  Core Faculty
                </span>
              </>
            }
            description="Meet Krishoba Academy's founder S. Krishnan and senior educators guiding TNPSC General Studies, GK, and English."
            actionHref="/faculty/"
            actionLabel="Meet All Faculty"
          />
          <ResponsiveGrid columns={2} gap="md">
            {featuredFaculty.map((member, idx) => (
              <Reveal key={member.slug} delayMs={idx * 70} className="h-full">
                <FacultyCard faculty={member} variant="compact" />
              </Reveal>
            ))}
          </ResponsiveGrid>
        </Container>
      </Section>

      {/* 6. Verified Achievements & Community Milestones */}
      <AchievementsSpotlight
        verifiedAchievement={verifiedAchievement}
        courseCount={allCourses.length}
      />

      {/* 7. Video Learning & Aspirant Stories (Real YouTube Thumbnails) */}
      <YouTubeLearningSection site={site} />

      {/* 8. TNPSC Job Updates Notice Board (Compact Scannable Rows) */}
      <JobNoticeBoard jobs={latestJobs} />

      {/* 9. Final WhatsApp Enquiry CTA */}
      <CTABlock site={site} />
    </SiteLayoutShell>
  );
}
