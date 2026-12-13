import type { Options } from "pino-http";

/**
 * Builds pino-http options for nestjs-pino (level, redaction, pretty in non-production).
 *
 * @returns Pino-http middleware configuration safe for request logging.
 */
export function createPinoHttpOptions(): Options {
  const isProd = process.env.NODE_ENV === "production";
  return {
    level: process.env.LOG_LEVEL ?? (isProd ? "info" : "debug"),
    redact: ["req.headers.authorization", "req.headers.cookie"],
    transport: isProd
      ? undefined
      : {
          target: "pino-pretty",
          options: {
            colorize: true,
            singleLine: true,
          },
        },
  };
}
