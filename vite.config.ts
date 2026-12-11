import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { writeFileSync, mkdirSync } from 'fs';
import { CATEGORIES } from './src/lib/categories';
import { seedEntries } from './src/data/seed';

const BASE_URL = 'https://editsfieldai.com';

function sitemapPlugin() {
  return {
    name: 'generate-sitemap-robots',
    apply: 'build' as const,
    closeBundle() {
      const published = seedEntries.filter((e) => e.status === 'published');
      const urls = [
        { loc: `${BASE_URL}/`, priority: '1.0' },
        ...CATEGORIES.map((c) => ({ loc: `${BASE_URL}${c.href}`, priority: '0.8' })),
        ...published.map((e) => ({ loc: `${BASE_URL}/entry/${e.slug}`, priority: '0.6' })),
        { loc: `${BASE_URL}/legal`, priority: '0.4' },
        { loc: `${BASE_URL}/privacy-policy`, priority: '0.4' },
        { loc: `${BASE_URL}/terms-of-use`, priority: '0.4' },
        { loc: `${BASE_URL}/disclaimer`, priority: '0.4' },
        { loc: `${BASE_URL}/search`, priority: '0.3' },
      ];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
      const robots = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${BASE_URL}/sitemap.xml
`;
      const out = path.resolve(__dirname, 'dist');
      mkdirSync(out, { recursive: true });
      writeFileSync(path.join(out, 'sitemap.xml'), sitemap);
      writeFileSync(path.join(out, 'robots.txt'), robots);
      console.log('Generated sitemap.xml and robots.txt');
    },
  };
}

export default defineConfig({
  plugins: [react(), sitemapPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
