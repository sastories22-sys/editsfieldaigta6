import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { writeFileSync, readFileSync, mkdirSync } from 'fs';
import { CATEGORIES } from './src/lib/categories';
import { seedEntries } from './src/data/seed';

const BASE_URL = 'https://editsfieldai.online';

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]!);
}

function prerenderHomePage(html: string) {
  const published = seedEntries
    .filter((entry) => entry.status === 'published')
    .sort((a, b) => (a.sort_order ?? 9999) - (b.sort_order ?? 9999));
  const categoryLinks = CATEGORIES.map((category) =>
    `<li><a href="${escapeHtml(category.href)}">${escapeHtml(category.pluralName)}</a></li>`,
  ).join('');
  const articleLinks = published.slice(0, 24).map((entry) =>
    `<li><a href="/entry/${escapeHtml(entry.slug)}">${escapeHtml(entry.title)}</a><p>${escapeHtml(entry.meta_description || entry.excerpt)}</p></li>`,
  ).join('');
  const fallback = `
    <main id="seo-prerender">
      <header>
        <a href="/" aria-label="EditSFieldAI home">EditSFieldAI</a>
        <nav aria-label="Main navigation"><ul>${categoryLinks}</ul></nav>
      </header>
      <section>
        <p>The GTA VI Knowledge Platform</p>
        <h1>The Complete GTA 6 Guide &amp; Database</h1>
        <p>EditSFieldAI is an independent editorial knowledge base for Grand Theft Auto VI, covering character biographies, mission walkthroughs, the Leonida map, vehicles, gameplay guides, and official updates. Each entry is reviewed and separates confirmed information from speculation.</p>
        <p>Explore the GTA VI database by category, or read the latest published guides below.</p>
      </section>
      <section aria-labelledby="database-heading">
        <h2 id="database-heading">Explore the GTA VI Database</h2>
        <ul>${categoryLinks}</ul>
      </section>
      <section aria-labelledby="latest-heading">
        <h2 id="latest-heading">Published GTA 6 Guides &amp; Articles</h2>
        <ul>${articleLinks || '<li>New editorial entries are being prepared for publication.</li>'}</ul>
      </section>
      <section aria-labelledby="standards-heading">
        <h2 id="standards-heading">Editorial Standards</h2>
        <p>Entries are reviewed for originality, accuracy, sourcing, useful detail, and readability. Confirmed Rockstar information is distinguished from community expectation.</p>
      </section>
      <footer>
        <p>© ${new Date().getFullYear()} EditSFieldAI. Independent fan project; not affiliated with Rockstar Games or Take-Two Interactive.</p>
        <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms-of-use">Terms of Use</a> · <a href="/disclaimer">Disclaimer</a>
      </footer>
    </main>`;
  return html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);
}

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
      const indexPath = path.join(out, 'index.html');
      const builtHtml = readFileSync(indexPath, 'utf8');
      writeFileSync(indexPath, prerenderHomePage(builtHtml));
      writeFileSync(path.join(out, 'sitemap.xml'), sitemap);
      writeFileSync(path.join(out, 'robots.txt'), robots);
      console.log('Generated prerendered homepage, sitemap.xml and robots.txt');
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
