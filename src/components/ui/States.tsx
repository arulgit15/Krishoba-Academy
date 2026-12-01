import { AlertTriangle, FileSearch } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export function LoadingState({ label = "Loading content..." }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="surface-paper rounded-xl p-6 text-center"
    >
      <div className="mx-auto h-6 w-40 animate-pulse rounded bg-sand" />
      <p className="type-meta mt-3">{label}</p>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: EmptyStateProps) {
  return (
    <div className="surface-paper rounded-xl p-8 text-center">
      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-academic-tint text-primary">
        <FileSearch className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="type-h3 mt-4">{title}</h3>
      <p className="type-body mx-auto mt-2 max-w-md text-sm text-ink-muted">
        {description}
      </p>
      {actionHref && actionLabel ? (
        <div className="mt-5">
          <ButtonLink href={actionHref} variant="secondary">
            {actionLabel}
          </ButtonLink>
        </div>
      ) : null}
    </div>
  );
}

export function ErrorState({
  title = "Unable to display content",
  description = "Please refresh or return to the homepage.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-status-closing-ink/25 bg-status-closing-bg p-6 text-center"
    >
      <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper text-status-closing-ink">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="type-h3 mt-3 text-status-closing-ink">{title}</h3>
      <p className="mt-1.5 text-sm text-ink">{description}</p>
    </div>
  );
}
