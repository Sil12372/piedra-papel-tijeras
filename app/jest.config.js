module.exports = {
  preset: 'react-native',
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest' // Usa babel-jest para JS, JSX, TS, TSX
  },
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|react-clone-referenced-element)/)'
  ],
  setupFilesAfterEnv: [
    '@testing-library/jest-native/extend-expect'
  ],
  testMatch: [
    '**/__tests__/**/*.test.[jt]s?(x)' // Busca tests en __tests__ con .test.js o .test.jsx
  ]
};

