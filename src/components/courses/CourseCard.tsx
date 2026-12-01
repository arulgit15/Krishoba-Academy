import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { CourseItem } from "@/lib/content/schemas";

interface CourseCardProps {
  course: CourseItem;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="surface-paper card-interactive flex h-full flex-col justify-between rounded-xl p-5 sm:p-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="academic">{course.category}</Badge>
          {course.isPlaceholder ? (
            <Badge variant="verify">Verify Batch</Badge>
          ) : null}
        </div>

        <div>
          <h3 className="type-h3">
            <Link
              href={`/courses/${course.slug}/`}
              className="hover:text-primary"
            >
              {course.title}
            </Link>
          </h3>
          {course.tamilTitle ? (
            <p className="tamil-text mt-1 text-xs font-medium text-ink-muted">
              {course.tamilTitle}
            </p>
          ) : null}
        </div>

        <p className="type-body text-sm text-ink-muted">
          {course.shortSummary}
        </p>

        <ul className="space-y-1.5 border-t border-sand-border pt-3 text-xs text-ink">
          {course.subjects.slice(0, 3).map((subject) => (
            <li key={subject} className="flex items-start gap-2">
              <BookOpen
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-ink"
                aria-hidden="true"
              />
              <span>{subject}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 border-t border-sand-border pt-4">
        <Link
          href={`/courses/${course.slug}/`}
          className="touch-target-y inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
        >
          <span>View Syllabus &amp; Approach</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
