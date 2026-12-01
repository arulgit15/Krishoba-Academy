import { Award, BookOpen, Clock, Compass, Target, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteSettings } from "@/lib/content/schemas";

const ICON_MAP = {
  book: BookOpen,
  target: Target,
  users: Users,
  award: Award,
  clock: Clock,
  compass: Compass,
};

interface WhyKrishobaSectionProps {
  differentiators: SiteSettings["differentiators"];
}

export function WhyKrishobaSection({ differentiators }: WhyKrishobaSectionProps) {
  const [primary, ...rest] = differentiators;
  const PrimaryIcon = primary ? ICON_MAP[primary.icon] : BookOpen;

  return (
    <Section surface="sand" bordered>
      <Container width="wide">
        <SectionHeading
          eyebrow="Why Krishoba Academy"
          title={
            <>
              Built for{" "}
              <span className="text-accent-serif word-underline-saffron">
                Retention, Speed
              </span>{" "}
              &amp; Real Exam Confidence
            </>
          }
          description="Practical teaching systems tailored to Tamil Nadu aspirants—not generic lecture slides."
        />

        <div className="grid grid-safe gap-5 lg:grid-cols-12">
          {/* Featured Bento Card */}
          {primary ? (
            <Reveal className="lg:col-span-5">
              <article className="surface-paper card-interactive bg-notebook-ruled flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-saffron">
                      <PrimaryIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-saffron-soft px-3 py-1 text-xs font-bold text-saffron-ink">
                      Signature Pedagogy
                    </span>
                  </div>
                  <h3 className="type-h2 text-xl sm:text-2xl">{primary.title}</h3>
                  <p className="type-body text-sm text-ink-muted sm:text-base">
                    {primary.description}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-sand-border pt-4">
                  <div className="rounded-xl bg-ivory p-3">
                    <p className="font-display text-xl font-bold text-primary">
                      <CountUp value={500} suffix="K+" />
                    </p>
                    <p className="text-xs text-ink-muted">YouTube Learners</p>
                  </div>
                  <div className="rounded-xl bg-ivory p-3">
                    <p className="font-display text-xl font-bold text-navy">
                      2012–2026
                    </p>
                    <p className="text-xs text-ink-muted">PYQ Trend Focus</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* Compact Horizontal Rows */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {rest.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <Reveal key={item.title} delayMs={(idx + 1) * 70}>
                  <article className="surface-paper card-interactive flex items-start gap-4 rounded-xl p-4 sm:p-5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-academic-tint text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="type-h3 text-base sm:text-lg">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
