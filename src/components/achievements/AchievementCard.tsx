import Image from "next/image";
import { Trophy } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { AchievementItem } from "@/lib/content/schemas";

interface AchievementCardProps {
  achievement: AchievementItem;
}

export function AchievementCard({ achievement }: AchievementCardProps) {
  return (
    <article className="surface-paper card-interactive group flex h-full flex-col overflow-hidden rounded-xl">
      {achievement.imageUrl ? (
        <div className="aspect-[16/10] w-full overflow-hidden border-b border-sand-border bg-academic-tint">
          <Image
            src={achievement.imageUrl}
            alt={achievement.imageAlt ?? achievement.title}
            width={640}
            height={400}
            className="media-reveal-img h-full w-full object-cover"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="saffron">{achievement.category}</Badge>
            <span className="type-meta tabular-nums-data">
              {achievement.examName} • {achievement.year}
            </span>
          </div>

          <h3 className="type-h3">{achievement.title}</h3>
          <p className="flex items-center gap-1.5 text-sm font-semibold text-primary">
            <Trophy className="h-4 w-4 shrink-0 text-saffron-ink" aria-hidden="true" />
            <span>{achievement.rankOrOutcome}</span>
          </p>
          <p className="type-body text-sm text-ink-muted">{achievement.story}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-sand-border pt-3 text-xs">
          <span className="font-semibold text-navy">
            {achievement.studentOrMilestoneName}
          </span>
          {!achievement.verified ? (
            <Badge variant="verify">Verify Before Launch</Badge>
          ) : null}
        </div>
      </div>
    </article>
  );
}
