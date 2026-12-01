import { Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppCTA } from "@/components/contact/WhatsAppCTA";
import type { SiteSettings } from "@/lib/content/schemas";

interface CTABlockProps {
  site: SiteSettings;
  eyebrow?: string;
  title?: string;
  description?: string;
  customMessage?: string;
}

export function CTABlock({
  site,
  eyebrow = "Admissions & Academic Guidance",
  title = "Plan Your TNPSC Preparation with Clarity",
  description = "Speak with Krishoba Academy's counselling desk on WhatsApp for upcoming batch schedules, syllabus orientation, and study-material guidance.",
  customMessage,
}: CTABlockProps) {
  return (
    <section className="section-pad-compact border-y border-academic-border bg-academic-tint">
      <Container width="wide">
        <div className="surface-paper bg-dot-matrix flex flex-col gap-6 rounded-2xl p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="type-eyebrow block">{eyebrow}</span>
            <h2 className="type-h2">{title}</h2>
            <p className="type-body text-ink-muted">{description}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0">
            <WhatsAppCTA
              phoneDigits={site.whatsappNumber}
              message={customMessage ?? site.whatsappDefaultMessage}
              size="lg"
            />
            <ButtonLink href="/contact/" variant="secondary" size="lg">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Contact Details</span>
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
