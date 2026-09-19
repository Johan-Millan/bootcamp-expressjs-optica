# API Óptica — Semana 08: Autorización y Seguridad

API REST para la gestión de un catálogo de lentes (dominio **óptica**), construida con
Express 5 + TypeScript + MongoDB/Mongoose, con autenticación JWT, RBAC y una capa completa
de seguridad (Helmet, CORS con whitelist, rate limiting diferenciado y sanitización de inputs).

## 🚀 Instalación

```bash
pnpm install   # o npm install
cp .env.example .env   # completar JWT_SECRET, MONGO_URI, ALLOWED_ORIGINS
pnpm run seed  # crea un admin y un user de prueba + 1 categoría + 1 lente
pnpm run dev
```

Credenciales de prueba tras el seed:
- **Admin:** admin@optica.com / Admin1234
- **User:** user@optica.com / User1234

## 🔒 Capas de seguridad aplicadas

| Capa | Implementación | Dónde |
|---|---|---|
| Autenticación | JWT firmado con `role` en el payload | `middlewares/auth.middleware.ts`, `utils/jwt.ts` |
| Autorización (RBAC) | `requireRole('admin')` reutilizable | `middlewares/role.middleware.ts` |
| Cabeceras HTTP | Helmet (CSP, HSTS, X-Content-Type-Options, etc.) | `config/security.ts` |
| CORS | Whitelist desde `.env`, nunca `*` | `config/security.ts` |
| Rate limiting auth | 5 req / 15 min en `/api/v1/auth/*` | `config/security.ts` |
| Rate limiting global | 100 req / 15 min en toda la API | `config/security.ts` |
| Sanitización | `express-mongo-sanitize` contra NoSQL injection | `app.ts` |
| Errores seguros | Sin stack trace expuesto al cliente | `middlewares/error.middleware.ts` |
| Contraseñas | Hash con bcrypt (12 rounds), nunca en texto plano | `models/user.model.ts` |
| Secretos | Todo en `.env`, nada hardcodeado | `.env.example` |

## 👥 Roles y permisos

| Rol | Puede |
|---|---|
| Público (sin token) | Ver catálogo de lentes (`GET /glasses`, `GET /glasses/:id`) |
| `user` | Todo lo anterior + crear lentes, actualizar **sus propios** lentes, ver su perfil |
| `admin` | Todo lo anterior + actualizar cualquier lente, eliminar lentes, listar todos los usuarios |

## 📍 Endpoints

### Auth (`/api/v1/auth`) — rate limit estricto (5/15min)
| Método | Ruta | Acceso |
|---|---|---|
| POST | `/register` | Público |
| POST | `/login` | Público |

### Usuarios (`/api/v1/users`)
| Método | Ruta | Acceso |
|---|---|---|
| GET | `/me` | Autenticado (cualquier rol) |
| GET | `/` | Solo `admin` |

### Lentes (`/api/v1/glasses`) — recurso principal
| Método | Ruta | Acceso |
|---|---|---|
| GET | `/` | Público |
| GET | `/:id` | Público |
| POST | `/` | Autenticado (cualquier rol) |
| PATCH | `/:id` | Autenticado — dueño del lente o `admin` |
| DELETE | `/:id` | Solo `admin` |

### Salud
| Método | Ruta | Acceso |
|---|---|---|
| GET | `/api/v1/public/health` | Público |

## 🧪 Pruebas sugeridas (Thunder Client / Postman)

1. `GET /glasses` sin token → 200 (público).
2. `POST /glasses` sin token → 401.
3. `POST /glasses` con token de `user` → 201.
4. `PATCH /glasses/:id` con token de otro `user` (no dueño) → 403.
5. `DELETE /glasses/:id` con token de `user` → 403; con token de `admin` → 204.
6. Revisar headers de la respuesta: `X-Content-Type-Options: nosniff`, `RateLimit-Remaining`.
7. Hacer 6 requests seguidos a `POST /auth/login` → el 6º devuelve `429`.
8. Enviar `{"email": {"$gt": ""}, "password": {"$gt": ""}}` en login → rechazado, no autentica (sanitización).
9. Hacer un request desde un origen fuera de `ALLOWED_ORIGINS` → error CORS.

## 🗂️ Estructura

```
src/
├── config/       (db, security: helmet/cors/rate-limit)
├── middlewares/  (auth, role, validate, error)
├── models/       (User, Category, Glasses)
├── routes/       (auth, user, glasses)
├── controllers/  (auth, glasses)
├── services/     (auth, glasses)
├── schemas/      (Zod: auth, glasses)
├── utils/        (AppError, jwt, logger, seed)
├── app.ts
└── server.ts
```
