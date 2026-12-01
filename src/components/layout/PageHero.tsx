import { Breadcrumbs, type BreadcrumbItem } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";

interface PageHeroProps {
  breadcrumbs: readonly BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  tamilSubtitle?: string;
  description: string;
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  tamilSubtitle,
  description,
}: PageHeroProps) {
  return (
    <section className="surface-page-hero relative overflow-hidden border-b border-sand-border py-9 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-saffron/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
      />

      <Container width="wide" className="relative">
        <Breadcrumbs items={breadcrumbs} />
        <div className="max-w-3xl border-l-4 border-saffron/85 pl-4 sm:pl-5">
          <div className="space-y-3">
            {eyebrow ? (
              <Badge
                variant="academic"
                className="bg-paper/95 shadow-[0_1px_2px_rgba(24,49,83,0.06)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-saffron" aria-hidden="true" />
                {eyebrow}
              </Badge>
            ) : null}
            <h1 className="type-h1">{title}</h1>
            {tamilSubtitle ? (
              <p className="tamil-text text-base font-semibold text-primary sm:text-lg">
                {tamilSubtitle}
              </p>
            ) : null}
            <p className="type-body text-ink/85">{description}</p>
          </div>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-primary/45 via-saffron/80 to-teal/45"
      />
    </section>
  );
}
