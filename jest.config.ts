import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

const config: Config = {
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "^react-dnd$": "<rootDir>/__mocks__/react-dnd.tsx",
    "^react-dnd-html5-backend$": "<rootDir>/__mocks__/react-dnd-html5-backend.ts",
  },
  testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/", "<rootDir>/e2e/"],
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/app/**/layout.tsx",
    "!src/**/*.d.ts",
  ],
};

export default createJestConfig(config);
