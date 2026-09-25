import { jest } from "@jest/globals";

jest.unstable_mockModule("../models/user.model.js", () => ({
  User: {
    findOne: jest.fn(),
    countDocuments: jest.fn(),
    create: jest.fn(),
  },
}));

const { User } = await import("../models/user.model.js");
const { registerUser, loginUser } = await import("../services/auth.service.js");

const mockFindOne = User.findOne as jest.Mock;
const mockCountDocuments = User.countDocuments as jest.Mock;
const mockCreate = User.create as jest.Mock;

describe("AuthService", () => {
  describe("registerUser", () => {
    const input = { name: "Juan Pérez", email: "juan@test.com", password: "password123" };

    it("debe registrar un usuario exitosamente (primer usuario -> admin)", async () => {
      mockFindOne.mockResolvedValue(null);
      mockCountDocuments.mockResolvedValue(0);
      mockCreate.mockResolvedValue({
        id: "user-1",
        name: input.name,
        email: input.email,
        role: "admin",
      });

      const result = await registerUser(input);

      expect(mockCreate).toHaveBeenCalledWith({ ...input, role: "admin" });
      expect(result.user.role).toBe("admin");
      expect(result.token).toEqual(expect.any(String));
    });

    it("debe registrar como 'user' cuando ya existen usuarios en el sistema", async () => {
      mockFindOne.mockResolvedValue(null);
      mockCountDocuments.mockResolvedValue(3);
      mockCreate.mockResolvedValue({
        id: "user-2",
        name: input.name,
        email: input.email,
        role: "user",
      });

      const result = await registerUser(input);

      expect(mockCreate).toHaveBeenCalledWith({ ...input, role: "user" });
      expect(result.user.role).toBe("user");
    });

    it("debe lanzar ConflictError (409) si el email ya existe", async () => {
      mockFindOne.mockResolvedValue({ id: "existing-user", email: input.email });

      await expect(registerUser(input)).rejects.toMatchObject({ statusCode: 409 });
      expect(mockCreate).not.toHaveBeenCalled();
    });
  });

  describe("loginUser", () => {
    const input = { email: "juan@test.com", password: "password123" };

    it("debe iniciar sesión con credenciales válidas", async () => {
      const userDoc = {
        id: "user-1",
        name: "Juan Pérez",
        email: input.email,
        role: "user",
        comparePassword: jest.fn().mockResolvedValue(true),
      };
      mockFindOne.mockReturnValue({ select: jest.fn().mockResolvedValue(userDoc) });

      const result = await loginUser(input);

      expect(userDoc.comparePassword).toHaveBeenCalledWith(input.password);
      expect(result.token).toEqual(expect.any(String));
      expect(result.user.email).toBe(input.email);
    });

    it("debe lanzar UnauthorizedError (401) con contraseña inválida", async () => {
      const userDoc = {
        id: "user-1",
        email: input.email,
        role: "user",
        comparePassword: jest.fn().mockResolvedValue(false),
      };
      mockFindOne.mockReturnValue({ select: jest.fn().mockResolvedValue(userDoc) });

      await expect(loginUser(input)).rejects.toMatchObject({ statusCode: 401 });
    });

    it("debe lanzar UnauthorizedError (401) si el usuario no existe", async () => {
      mockFindOne.mockReturnValue({ select: jest.fn().mockResolvedValue(null) });

      await expect(loginUser(input)).rejects.toMatchObject({ statusCode: 401 });
    });
  });
});
