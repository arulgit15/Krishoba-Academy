"use client";

import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics/events";
import { buildWhatsAppUrl } from "@/lib/utils/links";
import { cn } from "@/lib/utils/cn";

interface WhatsAppCTAProps {
  phoneDigits: string;
  message: string;
  label?: string;
  size?: "md" | "lg";
  context?: string;
  className?: string;
}

export function WhatsAppCTA({
  phoneDigits,
  message,
  label = "Enquire on WhatsApp",
  size = "md",
  context = "cta_block",
  className,
}: WhatsAppCTAProps) {
  const href = buildWhatsAppUrl(phoneDigits, message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_cta_click", { context })}
      className={cn(
        "type-button btn-interactive touch-target-y inline-flex items-center justify-center gap-2 rounded-lg bg-[#1F7A4D] font-semibold text-paper shadow-[0_6px_18px_-4px_rgba(31,122,77,0.32)] hover:bg-[#18633E]",
        size === "lg" ? "px-5 py-3 text-base" : "px-4 py-2.5 text-sm",
        className
      )}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
