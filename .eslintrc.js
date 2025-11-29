module.exports = {
  extends: ['next/core-web-vitals'],
  rules: {
    // Ignorar errores de require en archivos de scripts
    '@typescript-eslint/no-require-imports': 'off',
  },
  overrides: [
    {
      files: ['scripts/**/*.js', 'scripts/**/*.ts', 'jest.setup.js', 'test-connection.js'],
      rules: {
        '@typescript-eslint/no-require-imports': 'off',
        '@typescript-eslint/no-unused-vars': 'off',
      },
    },
  ],
};
