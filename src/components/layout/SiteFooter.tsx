import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/contact/SocialLinks";
import type { SiteSettings } from "@/lib/content/schemas";
import { PRIMARY_NAV_ITEMS } from "@/lib/navigation";
import { buildWhatsAppUrl } from "@/lib/utils/links";

interface SiteFooterProps {
  site: SiteSettings;
}

export function SiteFooter({ site }: SiteFooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    site.whatsappNumber,
    site.whatsappDefaultMessage
  );

  return (
    <footer className="border-t border-sand-border bg-navy text-ivory">
      <Container width="wide">
        <div className="grid grid-safe gap-10 py-12 md:grid-cols-12 lg:py-14">
          {/* Academy Identity */}
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-ivory/20 bg-paper">
                <Image
                  src="/images/brand/krishoba-logo.jpg"
                  alt={`${site.academyName} logo`}
                  width={44}
                  height={44}
                  className="h-full w-full object-cover"
                />
              </span>
              <div>
                <span className="block font-display text-xl font-bold text-paper">
                  {site.academyName}
                </span>
                <span className="tamil-text block text-xs text-sand">
                  {site.academyNameTamil}
                </span>
              </div>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-sand/90">
              {site.tagline}. Committed to structured Tamil Nadu competitive exam
              preparation with transparent mentorship and syllabus discipline.
            </p>
            <SocialLinks
              socials={site.socials}
              whatsappHref={whatsappHref}
              tone="dark"
            />
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-saffron uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[34px] items-center text-sm text-ivory/90 transition-colors hover:text-saffron"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/testimonials/"
                  className="inline-flex min-h-[34px] items-center text-sm text-ivory/90 transition-colors hover:text-saffron"
                >
                  Student Testimonials
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="space-y-3 md:col-span-4">
            <h2 className="text-xs font-bold tracking-wider text-saffron uppercase">
              Contact &amp; Admissions
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory/90">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                  aria-hidden="true"
                />
                <span>{site.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${site.email}`}
                  className="break-anywhere hover:text-saffron"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                  aria-hidden="true"
                />
                <span>
                  {site.addressLine}, {site.districtState}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col gap-3 border-t border-ivory/15 py-6 text-xs text-sand/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.academyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy/" className="hover:text-paper">
              Privacy Policy
            </Link>
            <Link href="/terms/" className="hover:text-paper">
              Terms &amp; Official Notice Disclaimer
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
