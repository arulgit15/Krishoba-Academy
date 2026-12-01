import { ExternalLink } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { LiteYouTubeEmbed } from "@/components/testimonials/LiteYouTubeEmbed";
import { Badge } from "@/components/ui/Badge";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SiteSettings } from "@/lib/content/schemas";

interface YouTubeVideoSlot {
  id: string;
  title: string;
  tag: string;
}

const FEATURED_CLASSES: readonly YouTubeVideoSlot[] = [
  {
    id: "QWE5VwjdZUY",
    title: "ஓரெழுத்து மொழி — Government Material Fun Shortcut",
    tag: "General Tamil",
  },
  {
    id: "liQoFjoDzCw",
    title: "Economics Years — Public Sector Fun Shortcut",
    tag: "GS Economics",
  },
  {
    id: "1QYzI91FPRk",
    title: "Constitutional Articles 330–342A — Fun Shortcut",
    tag: "Indian Polity",
  },
];

interface YouTubeLearningSectionProps {
  site: SiteSettings;
}

export function YouTubeLearningSection({ site }: YouTubeLearningSectionProps) {
  return (
    <Section id="testimonials" surface="ivory">
      <Container width="wide">
        <SectionHeading
          eyebrow="Video Learning & Aspirant Stories"
          title={
            <>
              Watch Krishoba Academy{" "}
              <span className="text-accent-serif word-underline-saffron">
                Sessions on Demand
              </span>
            </>
          }
          description="Click any class video below to stream directly—thumbnails load cleanly without slowing down mobile pages."
          actionHref="/testimonials/"
          actionLabel="Student Testimonials Hub"
        />

        <div className="grid grid-safe gap-6 lg:grid-cols-12">
          {/* Featured Main Video */}
          <div className="surface-paper flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-6">
            <div className="space-y-4">
              <LiteYouTubeEmbed
                title="INM Class | One Video | All Lessons — Krishoba Academy"
                videoUrl="https://www.youtube.com/watch?v=SzpYoFpTh6Y"
                youtubeId="SzpYoFpTh6Y"
              />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="academic">Featured One-Shot Class</Badge>
                  <Badge variant="saffron">500K+ Channel</Badge>
                </div>
                <h3 className="type-h3">
                  Indian National Movement — Complete One-Shot Revision
                </h3>
                <p className="text-sm text-ink-muted">
                  Sample how S. Krishnan breaks down dense TNPSC syllabus units
                  with memorable timelines and exam-focused clarity.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-sand-border pt-4">
              <ButtonLink href={site.socials.youtubeUrl} variant="primary" external>
                <YouTubeIcon className="h-4 w-4" aria-hidden="true" />
                <span>YouTube Channel</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={site.socials.instagramUrl} variant="secondary" external>
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                <span>Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          {/* 3 Compact Real Video Cards */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {FEATURED_CLASSES.map((vid) => (
              <article
                key={vid.id}
                className="surface-paper card-interactive grid grid-cols-1 items-center gap-4 rounded-xl p-3.5 sm:grid-cols-12 sm:p-4"
              >
                <div className="sm:col-span-5">
                  <LiteYouTubeEmbed
                    title={vid.title}
                    videoUrl={`https://www.youtube.com/watch?v=${vid.id}`}
                    youtubeId={vid.id}
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-7">
                  <Badge variant="teal">{vid.tag}</Badge>
                  <h3 className="tamil-text text-sm font-bold leading-snug text-navy sm:text-base">
                    {vid.title}
                  </h3>
                  <a
                    href={`https://www.youtube.com/watch?v=${vid.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
