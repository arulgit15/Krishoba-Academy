import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { FacultyItem } from "@/lib/content/schemas";

interface FacultyCardProps {
  faculty: FacultyItem;
  variant?: "compact" | "vertical";
}

export function FacultyCard({
  faculty,
  variant = "vertical",
}: FacultyCardProps) {
  if (variant === "compact") {
    return (
      <article className="surface-paper card-interactive group flex h-full flex-col overflow-hidden rounded-xl sm:flex-row">
        <div className="aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-sand-border bg-sand sm:aspect-auto sm:w-44 sm:border-r sm:border-b-0">
          <Image
            src={faculty.photoUrl}
            alt={faculty.photoAlt}
            width={400}
            height={300}
            className="media-reveal-img h-full w-full object-cover object-top"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="teal">{faculty.subject}</Badge>
            </div>
            <div>
              <h3 className="type-h3 text-lg">{faculty.name}</h3>
              <p className="text-xs font-semibold text-primary">
                {faculty.role}
                {faculty.qualification && !faculty.qualification.includes("[VERIFY")
                  ? ` • ${faculty.qualification}`
                  : ""}
              </p>
            </div>
            <p className="line-clamp-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              {faculty.bio}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-sand-border pt-2.5">
            <span className="flex min-w-0 items-center gap-1 truncate text-xs text-teal-ink">
              <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{faculty.specialty}</span>
            </span>
            <Link
              href={`/faculty/${faculty.slug}/`}
              className="touch-target-y inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline sm:text-sm"
            >
              <span>Profile</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="surface-paper card-interactive group flex h-full flex-col overflow-hidden rounded-xl">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-sand-border bg-sand">
        <Image
          src={faculty.photoUrl}
          alt={faculty.photoAlt}
          width={400}
          height={300}
          className="media-reveal-img h-full w-full object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="teal">{faculty.subject}</Badge>
            {!faculty.verified ? (
              <Badge variant="verify">Profile Placeholder</Badge>
            ) : null}
          </div>

          <div>
            <h3 className="type-h3">
              <Link
                href={`/faculty/${faculty.slug}/`}
                className="hover:text-primary"
              >
                {faculty.name}
              </Link>
            </h3>
            <p className="text-xs font-semibold text-primary">{faculty.role}</p>
          </div>

          <p className="type-body text-sm text-ink-muted">{faculty.bio}</p>
        </div>

        <div className="mt-4 space-y-1.5 border-t border-sand-border pt-3 text-xs text-ink-muted">
          <p>
            <strong className="text-navy">Qualification:</strong>{" "}
            {faculty.qualification}
          </p>
          <p>
            <strong className="text-navy">Experience:</strong>{" "}
            {faculty.experience}
          </p>
          <p className="flex items-start gap-1.5 text-teal-ink">
            <Award className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{faculty.specialty}</span>
          </p>
          <div className="pt-2">
            <Link
              href={`/faculty/${faculty.slug}/`}
              className="touch-target-y inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-hover"
            >
              <span>View Faculty Profile</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
