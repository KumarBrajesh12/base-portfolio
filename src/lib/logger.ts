import pino from "pino";
import { config } from "@/lib/config";

const baseLogger = pino({
  name: "learning-base",
  level: config.logLevel,
});

/** Structured logs via Pino. Avoid `name` in meta — it overrides the logger name. */
export const logger = {
  info: (message: string, meta?: Record<string, unknown>) =>
    baseLogger.info(meta ?? {}, message),
  warn: (message: string, meta?: Record<string, unknown>) =>
    baseLogger.warn(meta ?? {}, message),
  error: (message: string, meta?: Record<string, unknown>) =>
    baseLogger.error(meta ?? {}, message),
  debug: (message: string, meta?: Record<string, unknown>) =>
    baseLogger.debug(meta ?? {}, message),
};

export type Logger = typeof logger;
