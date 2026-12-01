import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/schema";
import { ShieldCheck } from "lucide-react";
import { JobsFilterClient } from "@/components/jobs/JobsFilterClient";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { CTABlock } from "@/components/ui/CTABlock";
import { getAllJobUpdates, getSiteSettings } from "@/lib/content/repository";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "TNPSC & Tamil Nadu Govt Job Updates",
    description:
      "Latest TNPSC, TNUSRB, and TRB job notifications with eligibility summaries, important dates, expiry badges, and direct links to official portals.",
    path: "/jobs/",
  });
}

export default function JobsListingPage() {
  const site = getSiteSettings();
  const jobs = getAllJobUpdates();
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "TNPSC Job Updates" },
  ] as const;

  return (
    <SiteLayoutShell>
      <JsonLd data={buildBreadcrumbJsonLd(site, breadcrumbs, "/jobs/")} />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Recruitment Desk"
        title="TNPSC & Tamil Nadu Government Job Updates"
        tamilSubtitle="அரசுப் பணி அறிவிப்புகள், தகுதிகள் மற்றும் கடைசித் தேதிகள்"
        description="Structured academy summaries with clear deadlines and direct links to official government portals for verification."
      />

      <Section surface="ivory">
        <Container width="wide">
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-academic-border bg-academic-tint p-4 text-sm text-navy">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <p>
              <strong>Official Verification Policy:</strong> Krishoba Academy
              provides editorial summaries to help aspirants track openings
              faster. Always read the linked official TNPSC / board notification
              PDF before submitting an application.
            </p>
          </div>

          <JobsFilterClient jobs={jobs} />
        </Container>
      </Section>

      <CTABlock
        site={site}
        title="Need Help Selecting the Right Exam Track?"
        description="Ask our mentorship team on WhatsApp about eligibility, syllabus overlap, and preparation timelines."
      />
    </SiteLayoutShell>
  );
}
