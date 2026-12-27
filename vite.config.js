import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Output stays in build/ so existing hosting settings keep working.
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'build' },
});
