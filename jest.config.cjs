module.exports = {
  testEnvironment: '<rootDir>/jest.env.cjs',
  testEnvironmentOptions: {
    customExportConditions: [''],
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/src/__mocks__/styleMock.js',
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/src/__mocks__/fileMock.js',
  },
  transform: {
    '^.+\\.m?[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: [
    'node_modules[\\\\/](?!(msw|@mswjs|@msw|until-async|rettime|outvariant|strict-event-emitter|headers-polyfill|@open-draft|tough-cookie|cookie|is-node-process)[\\\\/])',
  ],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/browser.js',
    '!src/__mocks__/**',
    '!src/**/*.test.{js,jsx}',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
}
