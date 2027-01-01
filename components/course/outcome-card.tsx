import type { ReactNode } from "react";

type OutcomeCardProps = {
  /** 24px icon. */
  icon: ReactNode;
  title: string;
  description: string;
};

export function OutcomeCard({ icon, title, description }: OutcomeCardProps) {
  return (
    <div className="flex flex-col gap-6 rounded-lg border border-subtle bg-surface p-5">
      <span className="text-accent">{icon}</span>
      <div className="flex flex-col gap-1">
        <h3 className="text-headline">{title}</h3>
        <p className="text-callout text-secondary">{description}</p>
      </div>
    </div>
  );
}
