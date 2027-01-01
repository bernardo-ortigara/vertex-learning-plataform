import { CircleAlert } from "lucide-react";
import { type ComponentProps, useId } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

type TextFieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  help?: string;
  /** Replaces the help text and marks the field invalid. */
  error?: string;
};

export function TextField({ label, help, error, className, ...props }: TextFieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? help;

  return (
    <div className={cn("flex w-full max-w-70 flex-col gap-1.5", className)}>
      <label htmlFor={id} className="self-start text-label">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          "focus-ring h-(--control-md) w-full rounded-sm border bg-surface px-3 text-callout text-primary placeholder:text-secondary",
          "disabled:bg-sunken disabled:text-disabled disabled:placeholder:text-disabled",
          error ? "border-danger" : "border-strong",
        )}
        {...props}
      />
      {message && (
        <p
          id={messageId}
          className={cn(
            "flex items-center gap-1 text-footnote",
            error ? "text-danger" : "text-secondary",
          )}
        >
          {error && <Icon icon={CircleAlert} size={14} />}
          {message}
        </p>
      )}
    </div>
  );
}
