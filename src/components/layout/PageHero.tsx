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
    <section className="bg-editorial-grid border-b border-sand-border bg-ivory py-10 sm:py-14">
      <Container width="wide">
        <Breadcrumbs items={breadcrumbs} />
        <div className="max-w-3xl space-y-3">
          {eyebrow ? <Badge variant="academic">{eyebrow}</Badge> : null}
          <h1 className="type-h1">{title}</h1>
          {tamilSubtitle ? (
            <p className="tamil-text text-base font-semibold text-primary sm:text-lg">
              {tamilSubtitle}
            </p>
          ) : null}
          <p className="type-body text-ink-muted">{description}</p>
        </div>
      </Container>
    </section>
  );
}
