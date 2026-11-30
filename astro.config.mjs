import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const LASTMOD = new Date('2026-11-30');

export default defineConfig({
  site: 'https://www.emergency24hourlocksmiths.co.uk',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you/') && !page.includes('/404'),
      serialize(item) {
        item.lastmod = LASTMOD.toISOString();
        return item;
      },
    }),
  ],
});
