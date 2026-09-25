import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest/presets/default-esm",
  testEnvironment: "node",
  extensionsToTreatAsEsm: [".ts"],
  moduleNameMapper: {
    // Permite que los imports relativos con extensión ".js" (requeridos por NodeNext)
    // resuelvan a los archivos .ts reales durante los tests.
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
  transform: {
    "^.+\\.ts$": ["ts-jest", { useESM: true }],
  },
  testMatch: ["**/__tests__/**/*.test.ts"],
  setupFiles: ["<rootDir>/src/__tests__/setupEnv.ts"],
  clearMocks: true,
  restoreMocks: true,
  // La primera corrida de mongodb-memory-server descarga el binario de Mongo,
  // así que se deja margen amplio para que no falle por timeout.
  testTimeout: 60000,
  collectCoverage: true,
  collectCoverageFrom: [
    "src/services/**/*.ts",
    "src/controllers/**/*.ts",
    // auth.controller.ts se deja fuera: el enunciado no pide cubrirlo con
    // integration tests (solo auth.service.ts está cubierto vía unit tests).
    "!src/controllers/auth.controller.ts",
  ],
  coverageDirectory: "coverage",
  coverageThreshold: {
    global: {
      statements: 80,
      branches: 70,
      functions: 80,
      lines: 80,
    },
  },
};

export default config;