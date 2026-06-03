export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { config } = await import("@/lib/config");
  const { logger } = await import("@/lib/logger");
  logger.info("Backend runtime ready", { nodeEnv: config.nodeEnv });
}
