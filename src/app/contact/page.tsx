import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/schema";
import { Clock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import { TrackedAnchor } from "@/components/analytics/TrackedAnchor";
import { SocialLinks } from "@/components/contact/SocialLinks";
import { WhatsAppEnquiryBuilder } from "@/components/contact/WhatsAppEnquiryBuilder";
import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { getSiteSettings } from "@/lib/content/repository";
import { buildWhatsAppUrl } from "@/lib/utils/links";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Contact & WhatsApp Admissions",
    description:
      "Connect with Krishoba Academy via WhatsApp, phone, email, or official social channels for TNPSC & Tamil Nadu exam batch enquiries.",
    path: "/contact/",
  });
}

export default function ContactPage() {
  const site = getSiteSettings();
  const whatsappHref = buildWhatsAppUrl(
    site.whatsappNumber,
    site.whatsappDefaultMessage
  );
  const telDigits = site.phoneDisplay.replace(/[^\d+]/g, "");
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Contact" },
  ] as const;

  return (
    <SiteLayoutShell>
      <JsonLd data={buildBreadcrumbJsonLd(site, breadcrumbs, "/contact/")} />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Admissions & Counselling"
        title="Connect with Krishoba Academy"
        tamilSubtitle="சேர்க்கை மற்றும் பாடத்திட்ட வழிகாட்டலுக்கு தொடர்பு கொள்ளவும்"
        description="Reach our academic counselling desk quickly through WhatsApp, phone call, or our official social channels."
      />

      <Section surface="ivory">
        <Container width="wide">
          {!site.contactVerified ? (
            <div className="mb-8 flex items-start gap-3 rounded-xl border border-saffron/45 bg-saffron-soft p-4 text-sm text-saffron-ink">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>
                <strong>Address &amp; Hours Note:</strong> Phone / WhatsApp (
                <strong>{site.phoneDisplay}</strong>) and Email (
                <strong>{site.email}</strong>) are from Krishoba Academy&apos;s
                official public listings. Update physical center street address
                (if applicable) and counselling hours via <code>/admin</code>{" "}
                and set <code>contactVerified: true</code>.
              </p>
            </div>
          ) : null}

          <div className="grid grid-safe gap-8 lg:grid-cols-12">
            {/* WhatsApp Interactive Enquiry Builder */}
            <div className="lg:col-span-7">
              <WhatsAppEnquiryBuilder whatsappNumber={site.whatsappNumber} />
            </div>

            {/* Direct Contact Channels */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="surface-paper rounded-2xl p-6 sm:p-8">
                <h2 className="type-h3">Direct Contact Channels</h2>

                <ul className="mt-5 space-y-4 text-sm text-ink">
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-academic-tint text-primary">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-navy uppercase">
                        Phone Helpline
                      </p>
                      <TrackedAnchor
                        href={telDigits ? `tel:${telDigits}` : "#"}
                        eventName="phone_click"
                        eventParams={{ context: "contact_page" }}
                        className="mt-0.5 inline-block font-semibold text-primary hover:underline"
                      >
                        {site.phoneDisplay}
                      </TrackedAnchor>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-academic-tint text-primary">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-navy uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${site.email}`}
                        className="break-anywhere mt-0.5 inline-block font-semibold text-primary hover:underline"
                      >
                        {site.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-academic-tint text-primary">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-navy uppercase">
                        Academy Address
                      </p>
                      <p className="mt-0.5 text-ink-muted">
                        {site.addressLine}, {site.districtState}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-academic-tint text-primary">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-navy uppercase">
                        Counselling Hours
                      </p>
                      <p className="mt-0.5 text-ink-muted">{site.officeHours}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 border-t border-sand-border pt-5">
                  <p className="mb-3 text-xs font-bold text-navy uppercase">
                    Official Social Channels
                  </p>
                  <SocialLinks
                    socials={site.socials}
                    whatsappHref={whatsappHref}
                    tone="light"
                  />
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </SiteLayoutShell>
  );
}
