import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  // En local usa '/', en producción './' funciona en cualquier subruta de GitHub Pages (github.io/tu-repo/)
  base: command === 'serve' ? '/' : (process.env.VITE_BASE_PATH ?? './'),
}));
