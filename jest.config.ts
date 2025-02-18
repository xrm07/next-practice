import type { Config } from 'jest';

const config: Config = {
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  moduleFileExtensions: ['js', 'json', 'jsx', 'ts', 'tsx', 'node'],
  roots: ['<rootDir>/src/tests'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: '@quramy/jest-prisma-node/environment',
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
  },
};

export default config;
