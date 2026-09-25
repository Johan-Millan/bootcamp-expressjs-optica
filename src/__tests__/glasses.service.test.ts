import { jest } from "@jest/globals";

// Mock completo del modelo Mongoose Glasses (unit test: sin DB real)
jest.unstable_mockModule("../models/glasses.model.js", () => ({
  Glasses: {
    find: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    findByIdAndDelete: jest.fn(),
  },
}));

const { Glasses } = await import("../models/glasses.model.js");
const {
  listGlasses,
  getGlassesById,
  createGlasses,
  updateGlasses,
  deleteGlasses,
} = await import("../services/glasses.service.js");

const mockFind = Glasses.find as jest.Mock;
const mockFindById = Glasses.findById as jest.Mock;
const mockCreate = Glasses.create as jest.Mock;
const mockFindByIdAndDelete = Glasses.findByIdAndDelete as jest.Mock;

const OWNER_ID = "507f1f77bcf86cd799439011";
const ADMIN_ID = "507f1f77bcf86cd799439099";
const ITEM_ID = "507f191e810c19729de860ea";

describe("GlassesService", () => {
  describe("listGlasses", () => {
    it("debe retornar todos los lentes con sus populates (happy path)", async () => {
      const mockItems = [
        { _id: ITEM_ID, name: "Ray-Ban Aviator", brand: "Ray-Ban" },
        { _id: "id2", name: "Oakley Holbrook", brand: "Oakley" },
      ];
      const secondPopulate = jest.fn().mockResolvedValue(mockItems);
      const firstPopulate = jest.fn().mockReturnValue({ populate: secondPopulate });
      mockFind.mockReturnValue({ populate: firstPopulate });

      const result = await listGlasses();

      expect(mockFind).toHaveBeenCalledTimes(1);
      expect(firstPopulate).toHaveBeenCalledWith("category", "name");
      expect(secondPopulate).toHaveBeenCalledWith("owner", "name email");
      expect(result).toEqual(mockItems);
    });

    it("debe retornar un arreglo vacío si no hay lentes registrados", async () => {
      const secondPopulate = jest.fn().mockResolvedValue([]);
      const firstPopulate = jest.fn().mockReturnValue({ populate: secondPopulate });
      mockFind.mockReturnValue({ populate: firstPopulate });

      const result = await listGlasses();

      expect(result).toEqual([]);
    });
  });

  describe("getGlassesById", () => {
    it("debe retornar el lente por id", async () => {
      const mockItem = { _id: ITEM_ID, name: "Ray-Ban Aviator" };
      mockFindById.mockReturnValue({ populate: jest.fn().mockResolvedValue(mockItem) });

      const result = await getGlassesById(ITEM_ID);

      expect(mockFindById).toHaveBeenCalledWith(ITEM_ID);
      expect(result).toEqual(mockItem);
    });

    it("debe lanzar NotFoundError (404) si el lente no existe", async () => {
      mockFindById.mockReturnValue({ populate: jest.fn().mockResolvedValue(null) });

      await expect(getGlassesById("no-existe")).rejects.toMatchObject({
        statusCode: 404,
      });
    });
  });

  describe("createGlasses", () => {
    it("debe crear el lente con datos válidos, asignando el owner", async () => {
      const input = {
        name: "Ray-Ban Aviator",
        brand: "Ray-Ban",
        category: "cat-1",
        price: 150,
        stock: 10,
      };
      const created = { _id: ITEM_ID, ...input, owner: OWNER_ID };
      mockCreate.mockResolvedValue(created);

      const result = await createGlasses(input, OWNER_ID);

      expect(mockCreate).toHaveBeenCalledWith({ ...input, owner: OWNER_ID });
      expect(result).toEqual(created);
    });
  });

  describe("updateGlasses", () => {
    it("debe actualizar el lente cuando el usuario es el dueño", async () => {
      const item = {
        _id: ITEM_ID,
        name: "Old name",
        owner: { toString: () => OWNER_ID },
        save: jest.fn().mockResolvedValue(undefined),
      };
      mockFindById.mockResolvedValue(item);

      const result = await updateGlasses(
        ITEM_ID,
        { name: "New name" },
        { id: OWNER_ID, email: "u@test.com", role: "user" }
      );

      expect(item.save).toHaveBeenCalledTimes(1);
      expect(result.name).toBe("New name");
    });

    it("debe permitir la actualización si el usuario es admin aunque no sea el dueño", async () => {
      const item = {
        _id: ITEM_ID,
        name: "Old name",
        owner: { toString: () => OWNER_ID },
        save: jest.fn().mockResolvedValue(undefined),
      };
      mockFindById.mockResolvedValue(item);

      const result = await updateGlasses(
        ITEM_ID,
        { name: "New name" },
        { id: ADMIN_ID, email: "admin@test.com", role: "admin" }
      );

      expect(result.name).toBe("New name");
    });

    it("debe lanzar ForbiddenError (403) si no es el dueño ni admin", async () => {
      const item = {
        _id: ITEM_ID,
        name: "Old name",
        owner: { toString: () => OWNER_ID },
        save: jest.fn(),
      };
      mockFindById.mockResolvedValue(item);

      await expect(
        updateGlasses(
          ITEM_ID,
          { name: "New name" },
          { id: "otro-usuario", email: "x@test.com", role: "user" }
        )
      ).rejects.toMatchObject({ statusCode: 403 });
      expect(item.save).not.toHaveBeenCalled();
    });

    it("debe lanzar NotFoundError (404) si el lente no existe", async () => {
      mockFindById.mockResolvedValue(null);

      await expect(
        updateGlasses("no-existe", { name: "X" }, { id: OWNER_ID, email: "u@test.com", role: "user" })
      ).rejects.toMatchObject({ statusCode: 404 });
    });
  });

  describe("deleteGlasses", () => {
    it("debe eliminar el lente existente", async () => {
      const deleted = { _id: ITEM_ID, name: "Ray-Ban Aviator" };
      mockFindByIdAndDelete.mockResolvedValue(deleted);

      const result = await deleteGlasses(ITEM_ID);

      expect(mockFindByIdAndDelete).toHaveBeenCalledWith(ITEM_ID);
      expect(result).toEqual(deleted);
    });

    it("debe lanzar NotFoundError (404) si el lente no existe", async () => {
      mockFindByIdAndDelete.mockResolvedValue(null);

      await expect(deleteGlasses("no-existe")).rejects.toMatchObject({
        statusCode: 404,
      });
    });
  });
});
