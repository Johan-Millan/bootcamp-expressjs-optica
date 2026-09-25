import { Glasses } from "../models/glasses.model.js";
// Se importa aunque no se use directamente: registra el schema "Category" en
// Mongoose, necesario porque .populate("category", ...) lo referencia por nombre.
import "../models/category.model.js";
import { NotFoundError, ForbiddenError } from "../utils/AppError.js";
import type { CreateGlassesInput, UpdateGlassesInput } from "../schemas/glasses.schema.js";
import type { JwtPayload } from "../utils/jwt.js";

export function listGlasses() {
  return Glasses.find().populate("category", "name").populate("owner", "name email");
}

export async function getGlassesById(id: string) {
  const item = await Glasses.findById(id).populate("category", "name");
  if (!item) throw new NotFoundError("Lente");
  return item;
}

export function createGlasses(input: CreateGlassesInput, ownerId: string) {
  return Glasses.create({ ...input, owner: ownerId });
}

export async function updateGlasses(id: string, input: UpdateGlassesInput, user: JwtPayload) {
  const item = await Glasses.findById(id);
  if (!item) throw new NotFoundError("Lente");

  // Regla: dueño del recurso O admin
  if (item.owner.toString() !== user.id && user.role !== "admin") {
    throw new ForbiddenError("Solo el dueño del recurso o un admin puede actualizarlo.");
  }

  Object.assign(item, input);
  await item.save();
  return item;
}

export async function deleteGlasses(id: string) {
  const item = await Glasses.findByIdAndDelete(id);
  if (!item) throw new NotFoundError("Lente");
  return item;
}