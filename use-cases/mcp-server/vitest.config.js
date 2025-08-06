import { defineConfig } from 'vitest/config'
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
  },
});
