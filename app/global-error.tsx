"use client";

import posthog from "posthog-js";
import NextError from "next/error";
import { useEffect } from "react";

// Catches errors in the root layout and the first render, where route-level boundaries and autocapture don't reach.
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    posthog.captureException(error);
  }, [error]);

  return (
    // global-error must include html and body tags
    <html lang="en">
      <body>
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
