import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tashdidalam.github.io',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  // The old site lived at /portfolio/. Old links keep working.
  redirects: { '/portfolio': '/' },
});
