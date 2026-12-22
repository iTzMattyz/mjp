import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Bundled into the page writer (scripts/prerender.mjs); Node cannot load its icons by name.
  ssr: { noExternal: ['lucide-react'] },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
