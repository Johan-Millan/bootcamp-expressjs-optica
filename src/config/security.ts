import helmet from "helmet";
import cors, { CorsOptions } from "cors";
import rateLimit from "express-rate-limit";

/**
 * HELMET
 * Configura cabeceras de seguridad HTTP: X-Content-Type-Options,
 * X-Frame-Options, Strict-Transport-Security (HSTS), Content-Security-Policy, etc.
 */
export const helmetMiddleware = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      objectSrc: ["'none'"],
      imgSrc: ["'self'", "data:"],
    },
  },
  hsts: {
    maxAge: 63072000, // 2 años, en segundos
    includeSubDomains: true,
    preload: true,
  },
});

/**
 * CORS con whitelist
 * NUNCA usar origin: "*" en producción. Solo los orígenes listados
 * en ALLOWED_ORIGINS (.env) pueden hacer requests.
 */
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const corsOptions: CorsOptions = {
  origin(origin, callback) {
    // Permite herramientas como Postman/Thunder Client (sin header Origin)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`Origen no permitido por CORS: ${origin}`));
    }
  },
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

export const corsMiddleware = cors(corsOptions);

/**
 * RATE LIMITING
 * - authLimiter: estricto, para /api/v1/auth (fuerza bruta en login/registro)
 * - globalLimiter: general, para toda la API
 */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  // En tests (Supertest) se hacen muchas requests seguidas en la misma ventana;
  // se sube el límite solo para NODE_ENV=test para no obtener 429 falsos.
  limit: process.env.NODE_ENV === "test" ? 1000 : 5,
  standardHeaders: true, // expone RateLimit-* en headers
  legacyHeaders: false,
  message: {
    status: "error",
    message: "Demasiados intentos de autenticación. Intenta de nuevo en 15 minutos.",
  },
});

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: process.env.NODE_ENV === "test" ? 1000 : 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: "error",
    message: "Demasiadas solicitudes. Intenta de nuevo más tarde.",
  },
});
