import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/schema";
import { ExternalLink, ShieldAlert } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { TestimonialsFilterClient } from "@/components/testimonials/TestimonialsFilterClient";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { CTABlock } from "@/components/ui/CTABlock";
import { getAllTestimonials, getSiteSettings } from "@/lib/content/repository";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Student Video Testimonials — YouTube & Instagram",
    description:
      "Watch student reviews, batch feedback, and preparation stories from Krishoba Academy on YouTube and Instagram.",
    path: "/testimonials/",
  });
}

export default function TestimonialsPage() {
  const site = getSiteSettings();
  const testimonials = getAllTestimonials();
  const hasUnverified = testimonials.some((t) => !t.verified);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Video Testimonials" },
  ] as const;

  return (
    <SiteLayoutShell>
      <JsonLd data={buildBreadcrumbJsonLd(site, breadcrumbs, "/testimonials/")} />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Student Voices"
        title="Video Testimonials & Aspirant Feedback"
        tamilSubtitle="மாணவர்களின் அனுபவங்களும் கருத்துகளும் — YouTube & Instagram"
        description="Click any YouTube story to play directly on demand, or open Instagram Reels cleanly without heavy background scripts."
      />

      <Section surface="ivory">
        <Container width="wide">
          {hasUnverified ? (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-saffron/40 bg-saffron-soft p-4 text-sm text-saffron-ink">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>
                <strong>Content Slot Notice:</strong> Entries marked{" "}
                <em>Placeholder Slot</em> await verified YouTube video IDs,
                Instagram Reel links, and student quotes via <code>/admin</code>.
              </p>
            </div>
          ) : null}

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={site.socials.youtubeUrl} variant="secondary" external>
              <YouTubeIcon className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>YouTube Channel</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={site.socials.instagramUrl} variant="secondary" external>
              <InstagramIcon className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Instagram Reels</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          </div>

          <TestimonialsFilterClient testimonials={testimonials} />
        </Container>
      </Section>

      <CTABlock site={site} />
    </SiteLayoutShell>
  );
}
