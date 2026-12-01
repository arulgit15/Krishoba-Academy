import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { AchievementItem } from "@/lib/content/schemas";

interface AchievementsSpotlightProps {
  verifiedAchievement?: AchievementItem;
  courseCount: number;
}

export function AchievementsSpotlight({
  verifiedAchievement,
  courseCount,
}: AchievementsSpotlightProps) {
  return (
    <Section id="achievements" surface="academic" bordered>
      <Container width="wide">
        <SectionHeading
          eyebrow="Milestones & Credibility"
          title={
            <>
              Growing Tamil Nadu&apos;s{" "}
              <span className="text-accent-serif word-underline-saffron">
                Exam-Ready
              </span>{" "}
              Community
            </>
          }
          description="Verified academy milestones today, with rank-holder stories published only as confirmed records are added."
          actionHref="/achievements/"
          actionLabel="View Results & Milestones"
        />

        <div className="grid grid-safe gap-6 lg:grid-cols-12">
          {/* Verified Metric Bar */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            <Reveal delayMs={0}>
              <div className="surface-paper flex items-center justify-between rounded-xl px-5 py-4">
                <div>
                  <p className="type-meta">YouTube Learning Community</p>
                  <p className="font-display text-2xl font-bold text-primary sm:text-3xl">
                    <CountUp value={500} suffix="K+" />
                  </p>
                </div>
                <Badge variant="saffron">Verified</Badge>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <div className="surface-paper flex items-center justify-between rounded-xl px-5 py-4">
                <div>
                  <p className="type-meta">Structured Exam Tracks</p>
                  <p className="font-display text-2xl font-bold text-navy sm:text-3xl">
                    <CountUp value={courseCount} />
                  </p>
                </div>
                <span className="text-xs font-semibold text-teal-ink">
                  TNPSC • TNUSRB • TET
                </span>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="surface-paper flex items-center justify-between rounded-xl px-5 py-4">
                <div>
                  <p className="type-meta">Official Portal Verification</p>
                  <p className="font-display text-2xl font-bold text-navy sm:text-3xl">
                    <CountUp value={100} suffix="%" />
                  </p>
                </div>
                <span className="text-xs font-semibold text-primary">
                  Direct Govt Links
                </span>
              </div>
            </Reveal>
          </div>

          {/* Horizontal Verified Spotlight Card */}
          <div className="lg:col-span-7">
            {verifiedAchievement ? (
              <Reveal delayMs={90} className="h-full">
                <article className="surface-paper card-interactive flex h-full flex-col overflow-hidden rounded-2xl sm:flex-row">
                  <div className="flex items-center justify-center border-b border-sand-border bg-ivory p-6 sm:w-56 sm:shrink-0 sm:border-r sm:border-b-0">
                    <Image
                      src={
                        verifiedAchievement.imageUrl ??
                        "/images/brand/krishoba-logo.jpg"
                      }
                      alt={
                        verifiedAchievement.imageAlt ??
                        verifiedAchievement.title
                      }
                      width={180}
                      height={180}
                      className="h-36 w-36 rounded-xl object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="saffron">
                          {verifiedAchievement.category}
                        </Badge>
                        <span className="type-meta">
                          {verifiedAchievement.year}
                        </span>
                      </div>
                      <h3 className="type-h3 text-xl">
                        {verifiedAchievement.title}
                      </h3>
                      <p className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                        <Trophy className="h-4 w-4 shrink-0 text-saffron-ink" aria-hidden="true" />
                        <span>{verifiedAchievement.rankOrOutcome}</span>
                      </p>
                      <p className="type-body text-sm text-ink-muted">
                        {verifiedAchievement.story}
                      </p>
                    </div>
                    <div className="mt-4 border-t border-sand-border pt-3">
                      <Link
                        href="/achievements/"
                        className="touch-target-y inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                      >
                        <span>Explore Achievements &amp; Student Stories</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ) : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}
