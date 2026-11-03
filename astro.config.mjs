// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Netlify define URL al compilar: la dirección .netlify.app o el dominio propio si ya está conectado.
// Lo usan el sitemap, las URL canónicas y el schema. En local se usa la dirección publicada.
const SITE = process.env.URL || 'https://resenasenunmomento.netlify.app';

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/gracias') && !page.endsWith('/demo'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
