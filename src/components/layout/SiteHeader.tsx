"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import type { SiteSettings } from "@/lib/content/schemas";
import { PRIMARY_NAV_ITEMS } from "@/lib/navigation";
import { buildWhatsAppUrl } from "@/lib/utils/links";
import { cn } from "@/lib/utils/cn";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/" || pathname === "";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

interface SiteHeaderProps {
  site: SiteSettings;
}

export function SiteHeader({ site }: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const [drawerOpen, setDrawerOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    site.whatsappNumber,
    site.whatsappDefaultMessage
  );

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-saffron focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-navy"
      >
        Skip to main content
      </a>

      {/* Deep Academic Navy Header with Warm Saffron Accent — slim compact height */}
      <header className="sticky top-0 z-30 border-b-2 border-saffron bg-navy text-paper shadow-[0_6px_20px_-6px_rgba(24,49,83,0.4)]">
        <Container width="wide">
          <div className="flex h-14 items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex min-w-0 items-center gap-2.5 rounded-lg py-1 pr-2"
            >
              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md bg-white p-0.5 ring-1 ring-saffron/70 shadow-xs sm:h-9 sm:w-9">
                <Image
                  src="/images/brand/krishoba-logo.jpg"
                  alt={`${site.academyName} logo`}
                  width={36}
                  height={36}
                  className="h-full w-full rounded-[4px] object-cover"
                  priority
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-display text-base font-bold leading-tight text-paper">
                  {site.academyName}
                </span>
                <span className="tamil-text hidden text-[10px] font-medium leading-none text-saffron sm:block">
                  {site.academyNameTamil}
                </span>
              </span>
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1.5 lg:flex"
            >
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex items-center rounded-md px-2.5 py-1 text-sm font-semibold leading-snug transition-colors",
                      active
                        ? "bg-saffron text-navy shadow-xs"
                        : "text-ivory/90 hover:bg-white/10 hover:text-saffron"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive hidden items-center gap-1.5 rounded-md bg-[#228B56] px-3.5 py-1.5 text-sm font-semibold leading-snug text-paper shadow-[0_4px_14px_-4px_rgba(34,139,86,0.45)] ring-1 ring-white/20 hover:bg-[#1B7346] sm:inline-flex"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                aria-controls="site-mobile-drawer"
                className="touch-target inline-flex items-center justify-center rounded-lg border border-white/20 bg-navy-soft text-paper transition-colors hover:border-saffron hover:text-saffron lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      <div
        id="site-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          drawerOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className={cn(
            "fixed inset-0 bg-navy/45 backdrop-blur-[1px] transition-opacity duration-200",
            drawerOpen ? "opacity-100" : "opacity-0"
          )}
        />

        <aside
          className={cn(
            "fixed inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-sand-border bg-ivory shadow-[var(--shadow-elevated)] transition-transform duration-200 ease-out",
            drawerOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex h-16 items-center justify-between border-b-2 border-saffron bg-navy px-4 text-paper">
            <span className="font-display text-base font-bold text-paper">
              {site.academyName}
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="touch-target inline-flex items-center justify-center rounded-lg border border-white/20 bg-navy-soft text-paper hover:border-saffron hover:text-saffron"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation links"
            className="flex-1 overflow-y-auto px-4 py-4"
          >
            <ul className="space-y-1.5">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "touch-target-y flex items-center rounded-lg px-3.5 text-base font-semibold transition-colors",
                        active
                          ? "bg-saffron-soft text-navy ring-1 ring-saffron/45"
                          : "text-navy hover:bg-sand"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="safe-pb-bar border-t border-sand-border bg-paper p-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDrawerOpen(false)}
              className="type-button touch-target-y flex w-full items-center justify-center gap-2 rounded-lg bg-[#1F7A4D] px-4 text-paper hover:bg-[#18633E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
