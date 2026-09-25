import { User } from "../models/user.model.js";
import { signToken } from "../utils/jwt.js";
import { ConflictError, UnauthorizedError } from "../utils/AppError.js";
import type { RegisterInput, LoginInput } from "../schemas/auth.schema.js";

export async function registerUser(input: RegisterInput) {
  const existing = await User.findOne({ email: input.email });
  if (existing) throw new ConflictError("Ya existe un usuario con ese email.");

  // El primer usuario registrado del sistema queda como admin; el resto, user.
  // (Regla simple para el bootcamp; en producción se gestionaría distinto)
  const isFirstUser = (await User.countDocuments()) === 0;

  const user = await User.create({
    ...input,
    role: isFirstUser ? "admin" : "user",
  });

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  return { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token };
}

export async function loginUser(input: LoginInput) {
  const user = await User.findOne({ email: input.email }).select("+password");
  if (!user) throw new UnauthorizedError("Credenciales inválidas.");

  const valid = await user.comparePassword(input.password);
  if (!valid) throw new UnauthorizedError("Credenciales inválidas.");

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  return { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token };
}
