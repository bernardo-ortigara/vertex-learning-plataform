import { ArrowRight, BookOpen, Check } from "lucide-react";
import { Icon } from "../ui/icon";
import { ResultAction, resultCardClass, ResultHeading } from "./result-card";

type LessonResultCardProps = {
  href: string;
  title: string;
  description: string;
  course: string;
  /** Such as "Lesson 5.1 in Data Fetching and Caching". */
  lessonLabel: string;
  keyPoints: string[];
};

/** A search result for a whole lesson. */
export function LessonResultCard({
  href,
  title,
  description,
  course,
  lessonLabel,
  keyPoints,
}: LessonResultCardProps) {
  return (
    <div className="@container">
      <article
        className={`${resultCardClass} grid px-1.5 pt-2.5 pb-1.5 @2xl:grid-cols-[1fr_auto] @2xl:gap-y-3 @2xl:p-5`}
      >
        <div className="flex min-w-0 flex-col gap-2.5 px-2.5 pt-3 @2xl:col-span-2 @2xl:gap-3 @2xl:p-0">
          <ResultHeading
            icon={<Icon icon={BookOpen} size={14} />}
            kind="Lesson"
            course={course}
            title={title}
            description={description}
          />
          {keyPoints.length > 0 && (
            <ul className="flex flex-col gap-1.5">
              {keyPoints.map((point) => (
                <li key={point} className="flex gap-2 text-callout">
                  <Icon icon={Check} size={14} className="mt-[3.5px] text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="px-2.5 pt-2.5 pb-4 text-footnote text-secondary @2xl:self-center @2xl:p-0">
          {lessonLabel}
        </p>
        <ResultAction
          href={href}
          label="Open lesson"
          title={title}
          trailingIcon={<Icon icon={ArrowRight} size={16} />}
        />
      </article>
    </div>
  );
}
