"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { trackEvent } from "@/lib/analytics/events";
import { buildWhatsAppUrl } from "@/lib/utils/links";
import { cn } from "@/lib/utils/cn";

interface FloatingWhatsAppButtonProps {
  phoneDigits: string;
  message: string;
}

/**
 * Medium-sized icon-only bottom-right floating WhatsApp CTA.
 * Appears immediately on interior pages, and on the homepage once the user scrolls down.
 */
export function FloatingWhatsAppButton({
  phoneDigits,
  message,
}: FloatingWhatsAppButtonProps) {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/" || pathname === "";
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > 340);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const visible = !isHome || scrolledPastHero;
  const href = buildWhatsAppUrl(phoneDigits, message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
      aria-label="Chat with Krishoba Academy on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() =>
        trackEvent("whatsapp_cta_click", { context: "floating_corner" })
      }
      className={cn(
        "btn-interactive fixed right-4 bottom-5 z-30 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25A75A] text-white shadow-[0_10px_24px_-6px_rgba(24,49,83,0.38)] ring-2 ring-paper/95 transition-all duration-200 hover:bg-[#1E8D4B] md:right-6 md:bottom-6",
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-4 opacity-0 pointer-events-none"
      )}
    >
      <WhatsAppIcon className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
