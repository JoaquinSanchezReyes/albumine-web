import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Rutas relativas: el sitio funciona igual en usuario.github.io/albumine-web/ y en un dominio propio.
  base: './',
  plugins: [react(), tailwindcss()],
});
