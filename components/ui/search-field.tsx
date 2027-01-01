"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Form from "next/form";
import posthog from "posthog-js";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Glass } from "./glass";
import { Icon } from "./icon";

type SearchFieldProps = {
  /** hero sits on a page over a Backdrop. compact sits inside the nav bar. */
  size?: "hero" | "compact";
  /** The results page this opens. The query is sent as `name`. */
  action: string;
  name?: string;
  label?: string;
  placeholder?: string;
  defaultValue?: string;
  className?: string;
};

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
  );
}

export function SearchField({
  size = "hero",
  action,
  name = "q",
  label = "Search lessons",
  placeholder = size === "hero" ? "What do you want to learn?" : "Search lessons",
  defaultValue = "",
  className,
}: SearchFieldProps) {
  const [query, setQuery] = useState(defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);
  const isCompact = size === "compact";

  function captureSearch() {
    posthog.capture("search_submitted", {
      search_size: size,
      query_length: query.trim().length,
    });
  }

  useEffect(() => {
    function focusOnShortcut(event: KeyboardEvent) {
      const hasCommand = event.metaKey || event.ctrlKey;
      if (isCompact) {
        if (event.key !== "/" || hasCommand || event.altKey || isTyping(event.target)) return;
      } else if (event.key.toLowerCase() !== "k" || !hasCommand || event.altKey || event.shiftKey) {
        return;
      }
      // Hidden fields, such as the desktop nav on mobile, leave the key alone.
      if (!inputRef.current?.offsetParent) return;
      event.preventDefault();
      inputRef.current.focus();
    }

    document.addEventListener("keydown", focusOnShortcut);
    return () => document.removeEventListener("keydown", focusOnShortcut);
  }, [isCompact]);

  const input = (
    <input
      ref={inputRef}
      name={name}
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder={placeholder}
      aria-label={label}
      aria-keyshortcuts={isCompact ? "/" : "Meta+K Control+K"}
      autoComplete="off"
      enterKeyHint="search"
      required
      className={cn(
        "min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-secondary",
        isCompact ? "text-label" : "h-full text-body",
      )}
    />
  );

  if (isCompact) {
    return (
      <Form
        action={action}
        role="search"
        onSubmit={captureSearch}
        className={cn(
          "focus-ring-within flex h-(--control-md) w-70 items-center gap-2 rounded-full bg-hover px-3",
          className,
        )}
      >
        <Icon icon={Search} size={16} className="text-secondary" />
        {input}
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            className="hit-area rounded-full text-secondary hover:text-primary"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
          >
            <Icon icon={X} size={16} />
          </button>
        ) : (
          <kbd aria-hidden className="font-sans text-caption text-secondary">
            /
          </kbd>
        )}
      </Form>
    );
  }

  return (
    <Glass
      className={cn(
        "w-full max-w-160 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-(--border-focus)",
        className,
      )}
    >
      <Form
        action={action}
        role="search"
        onSubmit={captureSearch}
        className="-m-px flex h-(--control-xl) items-center gap-3 pr-2 pl-5"
      >
        <Icon icon={Search} size={20} className="text-secondary" />
        {input}
        {query ? (
          <button
            type="submit"
            aria-label="Search"
            className="hit-area focus-ring flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-[background-color,scale] duration-150 hover:bg-accent-hover active:scale-[0.97] active:bg-accent-pressed active:duration-100 motion-reduce:active:scale-100"
          >
            <Icon icon={ArrowRight} size={18} />
          </button>
        ) : (
          <kbd
            aria-hidden
            className="mr-2 hidden h-7 items-center rounded-full bg-hover px-2.5 font-sans text-caption text-secondary md:flex"
          >
            ⌘K
          </kbd>
        )}
      </Form>
    </Glass>
  );
}
