import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import app from "../app.js";
import { signToken } from "../utils/jwt.js";

let mongod: MongoMemoryServer;

const userToken = () =>
  signToken({ id: new mongoose.Types.ObjectId().toString(), email: "user@test.com", role: "user" });

const adminToken = () =>
  signToken({ id: new mongoose.Types.ObjectId().toString(), email: "admin@test.com", role: "admin" });

function validGlassesPayload(overrides: Record<string, unknown> = {}) {
  return {
    name: "Ray-Ban Aviator",
    brand: "Ray-Ban",
    category: new mongoose.Types.ObjectId().toString(),
    price: 150,
    stock: 10,
    ...overrides,
  };
}

beforeAll(async () => {
  // Bug conocido de mongodb-memory-server en Windows: la carpeta temporal
  // para el dbPath no se crea sola. Se crea explícitamente antes de arrancar.
  const dbPath = path.join(os.tmpdir(), `mongo-mem-glasses-${Date.now()}`);
  fs.mkdirSync(dbPath, { recursive: true });

  mongod = await MongoMemoryServer.create({ instance: { dbPath, storageEngine: "wiredTiger" } });
  await mongoose.connect(mongod.getUri());
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod?.stop();
});

describe("Glasses routes (integration)", () => {
  describe("GET /api/v1/glasses", () => {
    it("responde 200 con un arreglo vacío inicialmente", async () => {
      const res = await request(app).get("/api/v1/glasses");

      expect(res.status).toBe(200);
      expect(res.body.data).toEqual([]);
    });
  });

  describe("POST /api/v1/glasses", () => {
    it("responde 201 con datos válidos (requiere auth)", async () => {
      const res = await request(app)
        .post("/api/v1/glasses")
        .set("Authorization", `Bearer ${userToken()}`)
        .send(validGlassesPayload());

      expect(res.status).toBe(201);
      expect(res.body.data.name).toBe("Ray-Ban Aviator");
      expect(res.body.data.owner).toBeDefined();
    });

    it("responde 422 con datos inválidos (Zod)", async () => {
      const res = await request(app)
        .post("/api/v1/glasses")
        .set("Authorization", `Bearer ${userToken()}`)
        .send({ name: "A" }); // faltan brand, category y price

      expect(res.status).toBe(422);
    });

    it("responde 401 sin token", async () => {
      const res = await request(app).post("/api/v1/glasses").send(validGlassesPayload());

      expect(res.status).toBe(401);
    });
  });

  describe("GET /api/v1/glasses/:id", () => {
    it("responde 200 con un lente existente", async () => {
      const created = await request(app)
        .post("/api/v1/glasses")
        .set("Authorization", `Bearer ${userToken()}`)
        .send(validGlassesPayload());

      const id = created.body.data._id ?? created.body.data.id;

      const res = await request(app).get(`/api/v1/glasses/${id}`);

      expect(res.status).toBe(200);
      expect(String(res.body.data._id)).toBe(String(id));
    });

    it("responde 404 con un id inexistente", async () => {
      const fakeId = new mongoose.Types.ObjectId().toString();

      const res = await request(app).get(`/api/v1/glasses/${fakeId}`);

      expect(res.status).toBe(404);
    });
  });

  describe("PATCH /api/v1/glasses/:id", () => {
    it("responde 200 al actualizar con datos válidos siendo el dueño", async () => {
      const token = userToken();
      const created = await request(app)
        .post("/api/v1/glasses")
        .set("Authorization", `Bearer ${token}`)
        .send(validGlassesPayload());

      const id = created.body.data._id;

      const res = await request(app)
        .patch(`/api/v1/glasses/${id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({ price: 200 });

      expect(res.status).toBe(200);
      expect(res.body.data.price).toBe(200);
    });

    it("responde 403 si otro usuario (no dueño ni admin) intenta actualizar", async () => {
      const created = await request(app)
        .post("/api/v1/glasses")
        .set("Authorization", `Bearer ${userToken()}`)
        .send(validGlassesPayload());

      const id = created.body.data._id;

      const res = await request(app)
        .patch(`/api/v1/glasses/${id}`)
        .set("Authorization", `Bearer ${userToken()}`) // otro usuario, distinto owner
        .send({ price: 999 });

      expect(res.status).toBe(403);
    });
  });

  describe("DELETE /api/v1/glasses/:id", () => {
    it("responde 204 al eliminar siendo admin", async () => {
      const created = await request(app)
        .post("/api/v1/glasses")
        .set("Authorization", `Bearer ${userToken()}`)
        .send(validGlassesPayload());

      const id = created.body.data._id;

      const res = await request(app)
        .delete(`/api/v1/glasses/${id}`)
        .set("Authorization", `Bearer ${adminToken()}`);

      expect(res.status).toBe(204);

      const check = await request(app).get(`/api/v1/glasses/${id}`);
      expect(check.status).toBe(404);
    });

    it("responde 403 si no es admin", async () => {
      const created = await request(app)
        .post("/api/v1/glasses")
        .set("Authorization", `Bearer ${userToken()}`)
        .send(validGlassesPayload());

      const id = created.body.data._id;

      const res = await request(app)
        .delete(`/api/v1/glasses/${id}`)
        .set("Authorization", `Bearer ${userToken()}`);

      expect(res.status).toBe(403);
    });
  });
});