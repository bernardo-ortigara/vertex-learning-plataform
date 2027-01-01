import { Play } from "lucide-react";
import type { ReactNode } from "react";
import { formatTime } from "@/lib/format-time";
import { Badge } from "../ui/badge";
import { CoverArt, type CoverGradient } from "../ui/cover-art";
import { Glass } from "../ui/glass";
import { Icon } from "../ui/icon";
import { ResultAction, resultCardClass, ResultHeading } from "./result-card";

type VideoResultCardProps = {
  /** The lesson page, with the start second in its query. */
  href: string;
  title: string;
  description: string;
  course: string;
  /** Such as "Lesson 5.1 in Data Fetching and Caching". */
  lessonLabel: string;
  /** The matched second. */
  startSeconds: number;
  clipSeconds: number;
  /** An image that fills its frame. A gradient shows without one. */
  thumbnail?: ReactNode;
  gradient?: CoverGradient;
};

/** A search result tied to a second in a lesson video. */
export function VideoResultCard({
  href,
  title,
  description,
  course,
  lessonLabel,
  startSeconds,
  clipSeconds,
  thumbnail,
  gradient,
}: VideoResultCardProps) {
  return (
    <div className="@container">
      <article
        className={`${resultCardClass} grid p-1.5 @2xl:grid-cols-[17rem_1fr_auto] @2xl:grid-rows-[1fr_auto] @2xl:gap-x-5 @2xl:pr-5`}
      >
        <div className="relative aspect-[344/195] overflow-hidden rounded-md @2xl:row-span-2 @2xl:aspect-auto @2xl:min-h-41">
          {thumbnail ?? <CoverArt gradient={gradient} className="absolute inset-0 h-full" />}
          <div className="absolute inset-0 flex items-center justify-center">
            <Glass
              aria-hidden
              weight="clear"
              tint="media"
              className="size-13 @2xl:size-12"
              contentClassName="flex size-full items-center justify-center text-on-media"
            >
              <Icon icon={Play} size={18} className="size-5 fill-current @2xl:size-4.5" />
            </Glass>
          </div>
          <Badge variant="glass" className="absolute! right-2 bottom-2 @2xl:right-2.5 @2xl:bottom-2.5">
            <span className="sr-only">Clip length </span>
            {formatTime(clipSeconds, { pad: false })}
          </Badge>
        </div>
        <div className="flex min-w-0 flex-col gap-2.5 px-2.5 pt-3 @2xl:col-span-2 @2xl:self-end @2xl:px-0">
          <ResultHeading
            icon={<Icon icon={Play} size={14} />}
            kind="Video"
            course={course}
            title={title}
            description={description}
          />
        </div>
        <p className="px-2.5 pt-2.5 pb-4 text-footnote text-secondary @2xl:mt-2.5 @2xl:mb-5 @2xl:self-center @2xl:p-0">
          {lessonLabel}
        </p>
        <ResultAction
          href={href}
          label={`Watch from ${formatTime(startSeconds)}`}
          title={title}
          leadingIcon={<Icon icon={Play} size={16} />}
          className="@2xl:mt-2.5 @2xl:mb-5"
        />
      </article>
    </div>
  );
}
