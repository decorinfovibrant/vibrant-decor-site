import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vibrantdecor.online',
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/malappuram/') &&
        !page.endsWith('/kozhikode/') &&
        !page.endsWith('/wayanad/'),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
