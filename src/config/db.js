import { MongoClient } from "mongodb";

const DB_NAME = process.env.DB_NAME || "bus-express";

let client;
let db;

/**
 * Connects to MongoDB using the native driver.
 * The caller (server.js) must await this before starting Express.
 */
export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not defined in the environment variables");
  }

  client = new MongoClient(uri);
  await client.connect();
  db = client.db(DB_NAME);

  console.log(`MongoDB connected (database: ${DB_NAME})`);
  return db;
};

/**
 * Returns the shared database instance.
 */
export const getDB = () => {
  if (!db) {
    throw new Error("Database is not connected. Call connectDB() first.");
  }
  return db;
};

/**
 * Closes the MongoDB connection gracefully.
 */
export const closeDB = async () => {
  if (client) {
    await client.close();
    client = undefined;
    db = undefined;
  }
};
