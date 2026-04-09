import mongoose, { type Mongoose } from "mongoose";

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Please define the MONGODB_URI environment variable.");
  }
  return uri;
}

const MONGODB_URI: string = getMongoUri();

type MongooseCache = {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
};

declare global {
  var mongooseCache: MongooseCache | undefined;
}

// Reuse a single cache object across hot reloads in development.
const globalWithCache = globalThis as typeof globalThis & {
  mongooseCache?: MongooseCache;
};

const cache: MongooseCache = globalWithCache.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!globalWithCache.mongooseCache) {
  globalWithCache.mongooseCache = cache;
}

export async function connectToDatabase(): Promise<Mongoose> {
  // Return immediately when an active connection already exists.
  if (cache.conn) {
    return cache.conn;
  }

  // Create one shared connection promise to prevent duplicate connections.
  if (!cache.promise) {
    cache.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  try {
    cache.conn = await cache.promise;
  } catch (error) {
    // Reset promise so a future call can retry after a failed attempt.
    cache.promise = null;
    throw error;
  }

  return cache.conn;
}
