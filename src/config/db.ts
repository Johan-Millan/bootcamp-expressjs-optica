import mongoose from "mongoose";
import { logger } from "../utils/logger.js";

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGO_URI as string;
  await mongoose.connect(uri);
  logger.info("Conectado a MongoDB");
}
