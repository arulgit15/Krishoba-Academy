import Image from "next/image";
import { ExternalLink, Quote } from "lucide-react";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Badge } from "@/components/ui/Badge";
import { LiteYouTubeEmbed } from "@/components/testimonials/LiteYouTubeEmbed";
import type { TestimonialItem } from "@/lib/content/schemas";

interface TestimonialCardProps {
  testimonial: TestimonialItem;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="surface-paper card-interactive flex h-full flex-col justify-between rounded-xl p-5 sm:p-6">
      <div className="space-y-4">
        {testimonial.platform === "youtube" ? (
          <LiteYouTubeEmbed
            title={`${testimonial.studentName} — ${testimonial.examOrBatch}`}
            videoUrl={testimonial.videoUrl}
            youtubeId={testimonial.youtubeId}
            thumbnailUrl={testimonial.thumbnailUrl}
          />
        ) : (
          <a
            href={testimonial.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-video w-full overflow-hidden rounded-lg border border-sand-border bg-sand"
          >
            <Image
              src={
                testimonial.thumbnailUrl ??
                "/images/placeholders/video-placeholder.svg"
              }
              alt={`${testimonial.studentName} Instagram Reel`}
              width={640}
              height={360}
              className="media-reveal-img h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-navy/25">
              <span className="touch-target inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-bold text-navy shadow-[var(--shadow-elevated)]">
                <InstagramIcon className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>View on Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </span>
          </a>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={testimonial.platform === "youtube" ? "academic" : "saffron"}>
            {testimonial.platform === "youtube" ? "YouTube" : "Instagram"}
          </Badge>
          {!testimonial.verified ? (
            <Badge variant="verify">Placeholder Slot</Badge>
          ) : null}
        </div>

        <blockquote className="relative pl-6 text-sm leading-relaxed text-ink">
          <Quote
            className="absolute top-0.5 left-0 h-4 w-4 text-saffron-ink"
            aria-hidden="true"
          />
          {testimonial.quote}
        </blockquote>
      </div>

      <div className="mt-4 border-t border-sand-border pt-3">
        <p className="text-sm font-bold text-navy">{testimonial.studentName}</p>
        <p className="type-meta">{testimonial.examOrBatch}</p>
      </div>
    </article>
  );
}
