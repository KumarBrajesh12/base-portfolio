export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { logger } = await import("@/lib/logger");
  logger.info("Backend runtime ready", {
    nodeEnv: process.env.NODE_ENV ?? "development",
  });
}
