import { defineConfig } from 'astro/config';
import { sites } from '@openai/sites-vite-plugin';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  vite: {
    plugins: [tailwindcss(), sites()],
  },
});
