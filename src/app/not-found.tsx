import { BookOpen, Briefcase, Home } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SiteLayoutShell } from "@/components/layout/SiteLayoutShell";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <SiteLayoutShell>
      <section className="bg-editorial-grid py-16 sm:py-24">
        <Container width="narrow">
          <div className="surface-paper rounded-2xl p-8 text-center sm:p-12">
            <span className="type-eyebrow">Error 404</span>
            <h1 className="type-h1 mt-2">Page Not Found</h1>
            <p className="type-body mx-auto mt-3 max-w-lg text-ink-muted">
              The page you requested may have moved or the link may be outdated.
              Explore Krishoba Academy courses, latest TNPSC job updates, or
              contact our admissions desk directly.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/" variant="primary">
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </ButtonLink>
              <ButtonLink href="/courses/" variant="secondary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Explore Courses</span>
              </ButtonLink>
              <ButtonLink href="/jobs/" variant="secondary">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>TNPSC Job Updates</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </SiteLayoutShell>
  );
}
