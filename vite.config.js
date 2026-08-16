import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Allow the live-preview proxy host to reach the dev server.
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
});
