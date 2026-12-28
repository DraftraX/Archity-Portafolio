import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://archity.pe',
  vite: {
    plugins: [tailwindcss()],
    // La CSP solo admite fuentes servidas desde el propio dominio, no incrustadas como data:.
    build: { assetsInlineLimit: 0 },
  },
});
