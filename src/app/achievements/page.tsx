import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/schema";
import { ShieldAlert } from "lucide-react";
import { AchievementsFilterClient } from "@/components/achievements/AchievementsFilterClient";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { CTABlock } from "@/components/ui/CTABlock";
import { getAllAchievements, getSiteSettings } from "@/lib/content/repository";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Achievements & Student Success Stories",
    description:
      "Verified student results, TNPSC rank holders, cadre selections, and academy milestones at Krishoba Academy.",
    path: "/achievements/",
  });
}

export default function AchievementsPage() {
  const site = getSiteSettings();
  const achievements = getAllAchievements();
  const hasUnverified = achievements.some((a) => !a.verified);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Achievements" },
  ] as const;

  return (
    <SiteLayoutShell>
      <JsonLd data={buildBreadcrumbJsonLd(site, breadcrumbs, "/achievements/")} />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Results & Milestones"
        title="Student Achievements & Selection Stories"
        tamilSubtitle="வெற்றி பெற்ற மாணவர்கள் மற்றும் அகாடமியின் சாதனைகள்"
        description="Celebrating hard-earned TNPSC and Tamil Nadu competitive exam selections through transparent, verified records."
      />

      <Section surface="ivory">
        <Container width="wide">
          {hasUnverified ? (
            <div className="mb-8 flex items-start gap-3 rounded-xl border border-saffron/40 bg-saffron-soft p-4 text-sm text-saffron-ink">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>
                <strong>Verification Notice:</strong> Slots marked{" "}
                <em>Verify Before Launch</em> are structural templates awaiting
                confirmed student names, exam ranks, and consent photographs via{" "}
                <code>/admin</code>.
              </p>
            </div>
          ) : null}

          <AchievementsFilterClient achievements={achievements} />
        </Container>
      </Section>

      <CTABlock
        site={site}
        title="Start Building Your Own Selection Story"
        description="Join a structured Krishoba Academy cohort with weekly tests and personal faculty feedback."
      />
    </SiteLayoutShell>
  );
}
