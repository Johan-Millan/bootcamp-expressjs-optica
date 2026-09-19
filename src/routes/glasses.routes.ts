import { Router } from "express";
import * as glassesController from "../controllers/glasses.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createGlassesSchema, updateGlassesSchema } from "../schemas/glasses.schema.js";

const router = Router();

// Públicas: cualquiera puede ver el catálogo, sin token
router.get("/", glassesController.getGlasses);
router.get("/:id", glassesController.getGlassesById);

// Autenticadas: cualquier usuario logueado puede crear
router.post(
  "/",
  authMiddleware,
  validate(createGlassesSchema),
  glassesController.createGlasses
);

// Autenticada + dueño o admin (la regla de dueño se valida dentro del service)
router.patch(
  "/:id",
  authMiddleware,
  validate(updateGlassesSchema),
  glassesController.updateGlasses
);

// Solo admin puede eliminar
router.delete(
  "/:id",
  authMiddleware,
  requireRole("admin"),
  glassesController.deleteGlasses
);

export default router;
