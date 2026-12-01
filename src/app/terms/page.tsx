import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { getSiteSettings } from "@/lib/content/repository";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Terms & Official Notification Disclaimer",
    description:
      "Website usage terms and official government recruitment verification policy for Krishoba Academy.",
    path: "/terms/",
  });
}

export default function TermsPage() {
  const site = getSiteSettings();

  return (
    <SiteLayoutShell>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Disclaimer" },
        ]}
        eyebrow="Legal & Verification"
        title="Terms & Official Notification Disclaimer"
        description={`Important usage terms and recruitment verification guidance for ${site.academyName}.`}
      />

      <Section surface="paper" bordered>
        <Container width="narrow">
          <div className="surface-paper space-y-5 rounded-2xl p-6 sm:p-8">
            <section className="space-y-2">
              <h2 className="type-h3">1. Not an Official Government Portal</h2>
              <p className="type-body text-sm text-ink-muted">
                {site.academyName} is an independent educational coaching
                academy. We are not affiliated with TNPSC, TNUSRB, TRB, or any
                government recruitment board.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="type-h3">2. Official Source Verification</h2>
              <p className="type-body text-sm text-ink-muted">
                All TNPSC and government job summaries published on this
                website are editorial guides. Applicants must verify dates,
                vacancies, eligibility, fees, and addenda directly on the linked
                official government portal before applying.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="type-h3">3. Course Schedules &amp; Information</h2>
              <p className="type-body text-sm text-ink-muted">
                Batch schedules, syllabus modules, and counseling timings are
                subject to academic updates. Contact our admissions desk via
                WhatsApp or phone for current cohort availability.
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </SiteLayoutShell>
  );
}
