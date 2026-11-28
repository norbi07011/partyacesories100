import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// VITE_PREVIEW=1 builds a self-contained preview (relative asset paths +
// in-memory routing) that can be hosted anywhere, e.g. as a shareable preview.
export default defineConfig({
  base: process.env.VITE_PREVIEW ? './' : '/',
  plugins: [react(), tailwindcss()],
});
