import express from "express";
import morgan from "morgan";
import { sanitizeInputs } from "./middlewares/sanitize.middleware.js";
import { helmetMiddleware, corsMiddleware, globalLimiter } from "./config/security.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import glassesRoutes from "./routes/glasses.routes.js";
import { logger } from "./utils/logger.js";

const app = express();

// --- Seguridad de cabeceras (SIEMPRE primero) ---
app.use(helmetMiddleware);

// --- CORS con whitelist ---
app.use(corsMiddleware);

// --- Rate limit global (100 req/15min) ---
app.use(globalLimiter);

// --- Parseo de body ---
app.use(express.json({ limit: "10kb" }));

// --- Sanitización contra NoSQL injection (limpia $ y . en req.body/query/params) ---
app.use(sanitizeInputs);

// --- Logging de requests ---
app.use(morgan("combined", { stream: { write: (msg) => logger.info(msg.trim()) } }));

// --- Ruta pública de salud ---
app.get("/api/v1/public/health", (_req, res) => {
  res.json({ status: "success", message: "API Óptica funcionando correctamente." });
});

// --- Rutas ---
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/glasses", glassesRoutes);

// --- 404 y manejador global de errores (SIEMPRE al final) ---
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
