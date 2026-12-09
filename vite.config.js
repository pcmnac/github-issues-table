import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Vite only serves the demo page (`npm start`) and runs the tests; the library itself is built with Babel (`npm run build`).
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    restoreMocks: true,
  },
});
