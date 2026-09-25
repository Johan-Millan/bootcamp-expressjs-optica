import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { User } from "../models/user.model.js";

const router = Router();

// GET /api/v1/users/me -> cualquier usuario autenticado ve su propio perfil
router.get("/me", authMiddleware, (req, res) => {
  res.json({ status: "success", data: req.user });
});

// GET /api/v1/users -> solo admin puede listar todos los usuarios
router.get("/", authMiddleware, requireRole("admin"), async (_req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.json({ status: "success", results: users.length, data: users });
  } catch (err) {
    next(err);
  }
});

export default router;
