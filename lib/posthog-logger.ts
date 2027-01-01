import { SeverityNumber, type AnyValueMap, type Logger } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

// Dedicated logger for PostHog Logs. Only lines emitted through logServer() are exported;
// the app's existing console output and loggers are not routed here.
let provider: LoggerProvider | null = null;
let logger: Logger | null = null;
let initialised = false;

function getLogger(): Logger | null {
  if (initialised) return logger;
  initialised = true;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  if (!token) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
      );
    }
    return null;
  }

  const host = (process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com").replace(/\/+$/, "");
  provider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": "vertex" }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }),
      }),
    ],
  });
  // Taken from the provider built above, not the global logs API, which can stay a no-op.
  logger = provider.getLogger("vertex-server");
  return logger;
}

type Level = "info" | "warn" | "error";

const SEVERITY: Record<Level, SeverityNumber> = {
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
};

// Fire and forget: emitting never waits on delivery and never throws.
export function logServer(level: Level, body: string, attributes?: AnyValueMap): void {
  try {
    getLogger()?.emit({
      body,
      severityNumber: SEVERITY[level],
      severityText: level.toUpperCase(),
      attributes,
    });
  } catch {
    // Logging must never affect the app.
  }
}

// Flush only at shutdown, with a short bound so a slow host cannot hold the process.
export async function shutdownServerLogs(): Promise<void> {
  if (!provider) return;
  try {
    await Promise.race([provider.shutdown(), new Promise<void>((resolve) => setTimeout(resolve, 2000))]);
  } catch {
    // Ignore delivery errors at shutdown.
  }
}
