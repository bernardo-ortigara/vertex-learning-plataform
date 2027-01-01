import { ChartNoAxesColumnIncreasing, Clock, Layers } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Avatar } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { CoverArt, type CoverGradient } from "../ui/cover-art";
import { Icon } from "../ui/icon";
import { LessonProgress } from "../ui/progress-bar";

type CourseCardProps = {
  href: string;
  title: string;
  summary: string;
  /** Display text, such as "6h 40m". */
  duration: string;
  moduleCount: number;
  /** Display text, such as "Beginner". */
  level?: string;
  instructorName?: string;
  /** Display text, such as "$49". */
  price?: string;
  popular?: boolean;
  /** Set once the learner has started the course. */
  progress?: { completed: number; total: number };
  /** A 16:9 image. A gradient shows without one. */
  cover?: ReactNode;
  gradient?: CoverGradient;
  /** Use h2 when the cards sit directly under the page title. */
  headingLevel?: "h2" | "h3";
  className?: string;
};

export function CourseCard({
  href,
  title,
  summary,
  duration,
  moduleCount,
  level,
  instructorName,
  price,
  popular = false,
  progress,
  cover,
  gradient,
  headingLevel: Heading = "h3",
  className,
}: CourseCardProps) {
  return (
    <article
      className={cn(
        "focus-ring-within relative flex flex-col rounded-lg border border-subtle bg-surface p-1.5 transition-[border-color,box-shadow] duration-150 hover:border-strong hover:shadow-raised",
        className,
      )}
    >
      <div className="relative aspect-video overflow-hidden rounded-md">
        {cover ?? <CoverArt gradient={gradient} />}
        {popular && (
          <Badge variant="glass" className="absolute! top-2.5 left-2.5">
            Popular
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 px-3 pt-4 pb-3">
        <div className="flex flex-col gap-1.5">
          <Heading className="text-title-3">
            <Link href={href} className="after:absolute after:inset-0 after:rounded-lg">
              {title}
            </Link>
          </Heading>
          <p className="line-clamp-2 text-callout text-secondary">{summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-footnote text-secondary">
          {level && (
            <span className="flex items-center gap-1">
              <Icon icon={ChartNoAxesColumnIncreasing} size={14} />
              {level}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Icon icon={Layers} size={14} />
            {moduleCount} {moduleCount === 1 ? "module" : "modules"}
          </span>
          <span className="flex items-center gap-1">
            <Icon icon={Clock} size={14} />
            {duration}
          </span>
        </div>
        {progress && <LessonProgress {...progress} />}
        {(instructorName || price) && (
          <div className="mt-auto flex items-center justify-between gap-3">
            {instructorName && (
              <span className="flex min-w-0 items-center gap-2 text-footnote">
                <Avatar name={instructorName} size="sm" decorative />
                <span className="truncate">{instructorName}</span>
              </span>
            )}
            {price && <span className="ml-auto text-label">{price}</span>}
          </div>
        )}
      </div>
    </article>
  );
}
