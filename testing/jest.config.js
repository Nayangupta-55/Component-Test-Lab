const nextJest = require('next/jest')
const createJestConfig = nextJest({ dir: './' })

module.exports = createJestConfig({
  testEnvironment: 'jest-environment-jsdom', // simulates the browser (jsdom)
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  collectCoverageFrom: ['components/**/*.js'],
  coverageThreshold: { global: { statements: 70, branches: 70, functions: 70, lines: 70 } },
})
