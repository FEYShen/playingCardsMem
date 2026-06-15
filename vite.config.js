import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['cards.jscom.com.au''],
  },
  preview: {
    allowedHosts: ['cards.jscom.com.au'],
  },
});
