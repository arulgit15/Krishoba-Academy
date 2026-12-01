import type { ReactNode } from "react";
import { FloatingWhatsAppButton } from "@/components/contact/FloatingWhatsAppButton";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSiteSettings } from "@/lib/content/repository";

interface SiteLayoutShellProps {
  children: ReactNode;
}

export function SiteLayoutShell({ children }: SiteLayoutShellProps) {
  const site = getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader site={site} />
      <main id="main-content" className="bg-paper-grain flex-1">
        {children}
      </main>
      <SiteFooter site={site} />
      <FloatingWhatsAppButton
        phoneDigits={site.whatsappNumber}
        message={site.whatsappDefaultMessage}
      />
    </div>
  );
}
