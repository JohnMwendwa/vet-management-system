import mongoose from "mongoose";

mongoose.set("strictQuery", true);

const getMongoUrl = () => {
  const mongoUrl =
    process.env.NODE_ENV === "production"
      ? process.env.MONGO_URL
      : process.env.LOCAL_URL;

  if (!mongoUrl) {
    throw new Error(
      process.env.NODE_ENV === "production"
        ? "MONGO_URL is not set"
        : "LOCAL_URL is not set"
    );
  }

  return mongoUrl;
};

interface MongooseCache {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached = global.mongooseCache ?? {
  connection: null,
  promise: null,
};

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

const connectDB = async () => {
  if (cached.connection) return cached.connection;

  if (!cached.promise) {
    cached.promise = mongoose.connect(getMongoUrl()).then((connection) => {
      console.log(`connected to database - ${connection.connection.host}`);
      return connection;
    });
  }

  try {
    cached.connection = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.connection;
};

export default connectDB;
