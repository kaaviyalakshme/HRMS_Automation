import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  { ignores: ['node_modules', 'test-results', 'playwright-report', 'blob-report', '.auth', 'downloads'] },
  ...tseslint.configs.recommended,
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**/*.ts'],
  },
  {
    // Assertions live in page objects (expectSaved, expectOpened, ...), so count those as assertions.
    files: ['tests/**/*.ts'],
    rules: {
      'playwright/expect-expect': ['warn', { assertFunctionPatterns: ['^expect', '\\.expect'] }],
    },
  },
);
