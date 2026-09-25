import { jest } from "@jest/globals";

// Unit test del controller en aislamiento: se mockea el service completo
// (sin DB real) para poder forzar tanto el happy path como los catch(err).
jest.unstable_mockModule("../services/glasses.service.js", () => ({
  listGlasses: jest.fn(),
  getGlassesById: jest.fn(),
  createGlasses: jest.fn(),
  updateGlasses: jest.fn(),
  deleteGlasses: jest.fn(),
}));

const glassesService = await import("../services/glasses.service.js");
const { UnauthorizedError } = await import("../utils/AppError.js");
const {
  getGlasses,
  getGlassesById,
  createGlasses,
  updateGlasses,
  deleteGlasses,
} = await import("../controllers/glasses.controller.js");

const mockListGlasses = glassesService.listGlasses as jest.Mock;
const mockGetGlassesById = glassesService.getGlassesById as jest.Mock;
const mockCreateGlasses = glassesService.createGlasses as jest.Mock;
const mockUpdateGlasses = glassesService.updateGlasses as jest.Mock;
const mockDeleteGlasses = glassesService.deleteGlasses as jest.Mock;

function mockRes() {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
}

const mockNext = jest.fn();

beforeEach(() => {
  mockNext.mockClear();
});

describe("GlassesController", () => {
  describe("getGlasses", () => {
    it("responde 200 con la lista (happy path)", async () => {
      const items = [{ _id: "1" }, { _id: "2" }];
      mockListGlasses.mockResolvedValue(items);
      const res = mockRes();

      await getGlasses({} as any, res, mockNext);

      expect(res.json).toHaveBeenCalledWith({ status: "success", results: 2, data: items });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it("llama a next(err) si el service falla", async () => {
      const error = new Error("DB caída");
      mockListGlasses.mockRejectedValue(error);
      const res = mockRes();

      await getGlasses({} as any, res, mockNext);

      expect(mockNext).toHaveBeenCalledWith(error);
      expect(res.json).not.toHaveBeenCalled();
    });
  });

  describe("getGlassesById", () => {
    it("llama a next(err) si el service falla (ej. 404)", async () => {
      const error = new Error("no encontrado");
      mockGetGlassesById.mockRejectedValue(error);
      const res = mockRes();

      await getGlassesById({ params: { id: "x" } } as any, res, mockNext);

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });

  describe("createGlasses", () => {
    it("llama a next(UnauthorizedError) si no hay req.user", async () => {
      const res = mockRes();

      await createGlasses({ body: {} } as any, res, mockNext);

      expect(mockNext).toHaveBeenCalledWith(expect.any(UnauthorizedError));
      expect(mockCreateGlasses).not.toHaveBeenCalled();
    });

    it("llama a next(err) si el service falla", async () => {
      const error = new Error("falló crear");
      mockCreateGlasses.mockRejectedValue(error);
      const res = mockRes();

      await createGlasses(
        { body: {}, user: { id: "u1", email: "u@test.com", role: "user" } } as any,
        res,
        mockNext
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });

  describe("updateGlasses", () => {
    it("llama a next(UnauthorizedError) si no hay req.user", async () => {
      const res = mockRes();

      await updateGlasses({ params: { id: "1" }, body: {} } as any, res, mockNext);

      expect(mockNext).toHaveBeenCalledWith(expect.any(UnauthorizedError));
      expect(mockUpdateGlasses).not.toHaveBeenCalled();
    });

    it("llama a next(err) si el service falla", async () => {
      const error = new Error("falló actualizar");
      mockUpdateGlasses.mockRejectedValue(error);
      const res = mockRes();

      await updateGlasses(
        { params: { id: "1" }, body: {}, user: { id: "u1", email: "u@test.com", role: "user" } } as any,
        res,
        mockNext
      );

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });

  describe("deleteGlasses", () => {
    it("responde 204 (happy path)", async () => {
      mockDeleteGlasses.mockResolvedValue({ _id: "1" });
      const res = mockRes();

      await deleteGlasses({ params: { id: "1" } } as any, res, mockNext);

      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
    });

    it("llama a next(err) si el service falla", async () => {
      const error = new Error("falló eliminar");
      mockDeleteGlasses.mockRejectedValue(error);
      const res = mockRes();

      await deleteGlasses({ params: { id: "1" } } as any, res, mockNext);

      expect(mockNext).toHaveBeenCalledWith(error);
    });
  });
});