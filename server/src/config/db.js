import mongoose from "mongoose";
import { env } from "./env.js";

export const connectDB = async () => {
  try {
    mongoose.set("strictQuery", true);

    await mongoose.connect(env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000
    });

    console.log(
      `MongoDB connected: ${mongoose.connection.host}`
    );

  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};