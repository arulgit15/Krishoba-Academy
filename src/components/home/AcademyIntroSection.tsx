import Link from "next/link";
import { ArrowRight, Compass, Layers } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";

export function AcademyIntroSection() {
  return (
    <Section surface="paper" bordered>
      <Container width="wide">
        <div className="grid grid-safe items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-4 lg:col-span-7">
            <span className="type-eyebrow block">About Krishoba Academy</span>
            <h2 className="type-h2">
              Built Around{" "}
              <span className="text-accent-serif word-underline-saffron">
                Consistency
              </span>
              , Syllabus Depth &amp;{" "}
              <span className="text-accent-serif word-underline-saffron">
                Honest Mentorship
              </span>
            </h2>
            <p className="type-body text-ink-muted">
              Cracking TNPSC and Tamil Nadu state competitive examinations is
              not about shortcuts—it requires steady mastery of{" "}
              <span className="word-highlight">Samacheer Kalvi</span> concepts,
              disciplined General Tamil &amp; General Studies revision, and
              realistic exam practice.
            </p>
            <p className="type-body text-ink-muted">
              At Krishoba Academy, we guide both full-time students and working
              aspirants through clear batch schedules, structured classroom &amp;
              test-series frameworks, and{" "}
              <span className="word-highlight">verified official notifications</span>.
            </p>
            <div className="pt-1">
              <Link
                href="/about/"
                className="touch-target-y inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
              >
                <span>Read Our Mission &amp; Teaching Philosophy</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="surface-sand bg-notebook-ruled rounded-2xl border p-6 sm:p-7">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-paper text-primary shadow-xs">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-navy">
                      Three-Pillar Study Cycle
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      Concept Classes → Samacheer Micro-Revision → Evaluated
                      Unit &amp; Full-Length Mock Tests.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-sand-border pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-paper text-teal-ink shadow-xs">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-navy">
                      Clear Official Guidance
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      Every TNPSC notification summary links directly to the
                      official portal so students verify dates and eligibility
                      with confidence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
