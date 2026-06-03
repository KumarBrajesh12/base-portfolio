import mongoose from "mongoose";
import { logger } from "@/lib/logger";

const MONGODB_URI = process.env.MONGODB_URI;

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

function getCache(): MongooseCache {
  if (!global.mongooseCache) {
    global.mongooseCache = { conn: null, promise: null };
  }
  return global.mongooseCache;
}

/**
 * Reuses a single Mongoose connection across hot reloads and serverless invocations.
 */
export async function connectDB(): Promise<typeof mongoose> {
  if (!MONGODB_URI) {
    throw new Error(
      "MONGODB_URI is not set. Add it to .env.local (see .env.example).",
    );
  }

  const cached = getCache();

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    const message = err instanceof Error ? err.message : String(err);
    logger.error("MongoDB connection failed", { message });
    throw err;
  }

  return cached.conn;
}

type DbState = "connected" | "disconnected" | "connecting" | "disconnecting";

const DB_STATES: Record<number, DbState> = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

export function getDbState(): DbState {
  return DB_STATES[mongoose.connection.readyState] ?? "disconnected";
}
