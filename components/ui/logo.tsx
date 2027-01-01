import { cn } from "@/lib/cn";

/** Placeholder wordmark. Replacing it here updates every screen. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-headline text-primary", className)}>
      <svg aria-hidden width="20" height="18" viewBox="0 0 20 18" fill="currentColor">
        <path d="M0 0L7 0L10 8L13 0L20 0L11.5 18L8.5 18L0 0Z" />
      </svg>
      Vertex
    </span>
  );
}
