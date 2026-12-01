import { MessageCircle, Send } from "lucide-react";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import type { SiteSettings } from "@/lib/content/schemas";
import { cn } from "@/lib/utils/cn";

interface SocialLinksProps {
  socials: SiteSettings["socials"];
  whatsappHref: string;
  tone?: "light" | "dark";
}

export function SocialLinks({
  socials,
  whatsappHref,
  tone = "light",
}: SocialLinksProps) {
  const pillClass = cn(
    "touch-target inline-flex items-center justify-center rounded-lg border transition-colors",
    tone === "dark"
      ? "border-ivory/20 bg-navy-soft text-ivory hover:border-saffron hover:text-saffron"
      : "border-sand-border bg-paper text-navy hover:bg-sand"
  );

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={pillClass}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={socials.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Krishoba Academy YouTube"
        className={pillClass}
      >
        <YouTubeIcon className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href={socials.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Krishoba Academy Instagram"
        className={pillClass}
      >
        <InstagramIcon className="h-4 w-4" aria-hidden="true" />
      </a>
      {socials.telegramUrl ? (
        <a
          href={socials.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Krishoba Academy Telegram"
          className={pillClass}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}
