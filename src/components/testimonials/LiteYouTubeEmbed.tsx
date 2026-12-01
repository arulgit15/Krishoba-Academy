"use client";

import Image from "next/image";
import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { trackEvent } from "@/lib/analytics/events";
import { extractYouTubeId } from "@/lib/utils/links";

interface LiteYouTubeEmbedProps {
  title: string;
  videoUrl: string;
  youtubeId?: string;
  thumbnailUrl?: string;
  onPlay?: () => void;
}

/**
 * Click-to-load YouTube facade: renders lightweight thumbnail & play trigger initially,
 * loading the YouTube privacy-enhanced iframe only on explicit user interaction.
 */
export function LiteYouTubeEmbed({
  title,
  videoUrl,
  youtubeId,
  thumbnailUrl,
  onPlay,
}: LiteYouTubeEmbedProps) {
  const [activated, setActivated] = useState(false);
  const resolvedId = youtubeId || extractYouTubeId(videoUrl);
  const posterSrc =
    thumbnailUrl ||
    (resolvedId
      ? `https://i.ytimg.com/vi/${resolvedId}/hqdefault.jpg`
      : "/images/placeholders/video-placeholder.svg");

  if (activated && resolvedId) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-navy">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${resolvedId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="h-full w-full border-0"
        />
      </div>
    );
  }

  if (!resolvedId) {
    return (
      <a
        href={videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          trackEvent("testimonial_video_play", { platform: "youtube_external" });
          onPlay?.();
        }}
        className="group relative block aspect-video w-full overflow-hidden rounded-lg border border-sand-border bg-navy"
      >
        <Image
          src={posterSrc}
          alt={title}
          width={640}
          height={360}
          className="media-reveal-img h-full w-full object-cover opacity-90"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-navy/25">
          <span className="touch-target inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-bold text-navy shadow-[var(--shadow-elevated)]">
            <Play className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
            <span>Watch on YouTube</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setActivated(true);
        trackEvent("testimonial_video_play", { platform: "youtube_embed" });
        onPlay?.();
      }}
      aria-label={`Play video: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-lg border border-sand-border bg-navy text-left"
    >
      <Image
        src={posterSrc}
        alt={title}
        width={640}
        height={360}
        className="media-reveal-img h-full w-full object-cover opacity-95"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-navy/20 transition-colors group-hover:bg-navy/30">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-saffron text-navy shadow-[var(--shadow-elevated)] transition-transform group-hover:scale-105">
          <Play className="ml-0.5 h-6 w-6 fill-navy" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
