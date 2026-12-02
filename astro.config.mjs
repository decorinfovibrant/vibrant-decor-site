import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vibrantdecor.online',
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
