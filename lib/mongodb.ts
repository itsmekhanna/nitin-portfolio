import mongoose from "mongoose";
import dns from "dns";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable.");
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached = global.mongooseCache ?? {
  conn: null,
  promise: null,
};

global.mongooseCache = cached;

async function connectWithFallback() {
  try {
    return await mongoose.connect(MONGODB_URI);
  } catch (error) {
    const err = error as { code?: string; syscall?: string };

    if (
      err.code === "ECONNREFUSED" &&
      err.syscall === "querySrv" &&
      MONGODB_URI.startsWith("mongodb+srv://")
    ) {
      const originalServers = dns.getServers();
      dns.setServers(["8.8.8.8", "8.8.4.4"]);
      console.warn(
        "MongoDB SRV resolution failed with local DNS. Falling back to public DNS servers."
      );

      try {
        return await mongoose.connect(MONGODB_URI);
      } finally {
        dns.setServers(originalServers);
      }
    }

    throw error;
  }
}

export default async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = connectWithFallback();
  }

  cached.conn = await cached.promise;

  return cached.conn;
}