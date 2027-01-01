import type { Instrumentation } from "next";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { getPostHogServer } = await import("./lib/posthog-server");
    getPostHogServer();

    // PostHog Logs: emit without awaiting delivery, flush only at shutdown.
    const { logServer, shutdownServerLogs } = await import("./lib/posthog-logger");
    logServer("info", "server_started", {
      node_env: process.env.NODE_ENV ?? "unknown",
    });
    process.once("SIGTERM", () => {
      void shutdownServerLogs();
    });
  }
}

// Next.js calls this when a Server Component, Route Handler or Server Action throws.
export const onRequestError: Instrumentation.onRequestError = async (error, request) => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  try {
    const { logServer } = await import("./lib/posthog-logger");
    logServer("error", "request_error", {
      path: request.path,
      method: request.method,
      error_name: error instanceof Error ? error.name : "UnknownError",
    });
    const { getPostHogServer } = await import("./lib/posthog-server");
    const posthog = getPostHogServer();
    if (!posthog) return;
    // Link the error to the browser's PostHog person when the cookie carries its distinct id.
    let distinctId: string | undefined;
    const cookieHeader = request.headers.cookie;
    const cookies = Array.isArray(cookieHeader) ? cookieHeader.join(";") : cookieHeader;
    const match = cookies?.match(/ph_phc_[A-Za-z0-9]+_posthog=([^;]+)/);
    if (match) {
      try {
        distinctId = JSON.parse(decodeURIComponent(match[1])).distinct_id;
      } catch {
        // Ignore an unreadable PostHog cookie.
      }
    }
    await posthog
      .captureExceptionImmediate(error, {
        distinctId,
        properties: { path: request.path, method: request.method },
      })
      .catch(() => {});
  } catch {
    // Reporting must never fail the request.
  }
};
