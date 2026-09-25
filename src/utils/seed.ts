import "dotenv/config";
import mongoose from "mongoose";
import { User } from "../models/user.model.js";
import { Category } from "../models/category.model.js";
import { Glasses } from "../models/glasses.model.js";
import { logger } from "./logger.js";

async function seed() {
  await mongoose.connect(process.env.MONGO_URI as string);

  await Promise.all([User.deleteMany({}), Category.deleteMany({}), Glasses.deleteMany({})]);

  const admin = await User.create({
    name: "Admin Óptica",
    email: "admin@optica.com",
    password: "Admin1234",
    role: "admin",
  });

  const user = await User.create({
    name: "Usuario Cliente",
    email: "user@optica.com",
    password: "User1234",
    role: "user",
  });

  const category = await Category.create({ name: "Sol", description: "Lentes de sol" });

  await Glasses.create({
    name: "Ray-Ban Aviator",
    brand: "Ray-Ban",
    category: category._id,
    price: 350000,
    stock: 15,
    owner: admin._id,
  });

  logger.info("Seed completado: admin@optica.com / Admin1234, user@optica.com / User1234");
  await mongoose.disconnect();
}

seed().catch((err) => {
  logger.error("Error en seed:", err);
  process.exit(1);
});
