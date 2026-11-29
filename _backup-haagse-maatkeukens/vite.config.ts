import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// VITE_PREVIEW=1 builds a self-contained preview (relative asset paths +
// in-memory routing) that can be hosted anywhere, e.g. as a shareable preview.
export default defineConfig({
  base: process.env.VITE_PREVIEW ? './' : '/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Libraries change far less often than our code: separate chunks stay cached across deploys.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(id)) return 'vendor-react';
          if (/node_modules\/(gsap|lenis)\//.test(id)) return 'vendor-motion';
          return 'vendor';
        },
      },
    },
  },
});
