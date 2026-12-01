import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/schema";
import { FacultyCard } from "@/components/faculty/FacultyCard";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { ResponsiveGrid } from "@/components/layout/ResponsiveGrid";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { Reveal } from "@/components/motion/Reveal";
import { CTABlock } from "@/components/ui/CTABlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAllFaculty, getSiteSettings } from "@/lib/content/repository";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Faculty & Academic Mentors",
    description:
      "Meet Krishoba Academy's founder S. Krishnan and subject educators guiding GK, English, General Tamil, and Aptitude for TNPSC exams.",
    path: "/faculty/",
  });
}

export default function FacultyDirectoryPage() {
  const site = getSiteSettings();
  const facultyList = getAllFaculty();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Faculty" },
  ] as const;

  return (
    <SiteLayoutShell>
      <JsonLd data={buildBreadcrumbJsonLd(site, breadcrumbs, "/faculty/")} />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Faculty & Mentorship"
        title="Founder & Academic Mentors"
        tamilSubtitle="அனுபவமிக்க பாடத்திட்ட வழிகாட்டிகள் & பயிற்சியாளர்கள்"
        description="Led by Founder S. Krishnan alongside dedicated subject educators for GK, General English, General Tamil, and Aptitude."
      />

      <Section surface="ivory">
        <Container width="wide">
          <SectionHeading
            eyebrow="Teaching Team"
            title="Academic Mentors & Subject Specialists"
            description="Profiles marked with a placeholder note await verified credentials and portraits via /admin."
          />
          <ResponsiveGrid columns={2} gap="md">
            {facultyList.map((member, idx) => (
              <Reveal key={member.slug} delayMs={idx * 70} className="h-full">
                <FacultyCard faculty={member} variant="compact" />
              </Reveal>
            ))}
          </ResponsiveGrid>
        </Container>
      </Section>

      <CTABlock
        site={site}
        title="Schedule an Orientation Call with Our Academic Team"
        description="Reach out on WhatsApp to ask about subject-wise schedules, Tamil/English medium classes, or test series mentoring."
      />
    </SiteLayoutShell>
  );
}
