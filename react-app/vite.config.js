// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: "/booking-dashboard/",
 // <-- ADD THIS
  plugins: [react()],
});
