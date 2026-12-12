import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration: just tells Vite to understand React (JSX) files.
export default defineConfig({
  plugins: [react()],
});
