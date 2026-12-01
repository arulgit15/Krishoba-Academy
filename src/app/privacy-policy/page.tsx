import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { getSiteSettings } from "@/lib/content/repository";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Privacy Policy",
    description:
      "Privacy policy and analytics disclosure for Krishoba Academy public website.",
    path: "/privacy-policy/",
  });
}

export default function PrivacyPolicyPage() {
  const site = getSiteSettings();

  return (
    <SiteLayoutShell>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description={`How ${site.academyName} handles website visitors and privacy-respecting analytics.`}
      />

      <Section surface="paper" bordered>
        <Container width="narrow">
          <div className="surface-paper space-y-5 rounded-2xl p-6 sm:p-8">
            <section className="space-y-2">
              <h2 className="type-h3">1. Public Information Website</h2>
              <p className="type-body text-sm text-ink-muted">
                This website is an informational resource for courses, faculty,
                achievements, and TNPSC recruitment summaries. We do not collect
                student logins, payment card data, or personal database records
                on this public site.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="type-h3">2. WhatsApp &amp; External Links</h2>
              <p className="type-body text-sm text-ink-muted">
                When you choose to initiate a WhatsApp enquiry, phone call, or
                visit external YouTube, Instagram, or official TNPSC portals,
                those interactions are governed by the respective platform&apos;s
                privacy policy.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="type-h3">3. Analytics &amp; Performance</h2>
              <p className="type-body text-sm text-ink-muted">
                Where configured, aggregated analytics (such as Google Analytics
                4 or Cloudflare Web Analytics) measure page traffic and button
                clicks without transmitting phone numbers, names, or personal
                identifiers in event payloads.
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </SiteLayoutShell>
  );
}
