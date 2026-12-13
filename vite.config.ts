import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { writeFileSync, readFileSync, mkdirSync } from 'fs';
import { CATEGORIES } from './src/lib/categories';
import { seedEntries, type BodyBlock } from './src/data/seed';

const BASE_URL = 'https://editsfieldai.online';

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]!);
}

function renderBodyBlock(block: BodyBlock): string {
  switch (block.type) {
    case 'paragraph': return '<p>' + escapeHtml(block.text) + '</p>';
    case 'heading': return '<h2>' + escapeHtml(block.text) + '</h2>';
    case 'list': return '<ul>' + block.items.map((item) => '<li>' + escapeHtml(item) + '</li>').join('') + '</ul>';
    case 'quote': return '<blockquote><p>' + escapeHtml(block.text) + '</p>' + (block.cite ? '<cite>' + escapeHtml(block.cite) + '</cite>' : '') + '</blockquote>';
    case 'table': return '<table><thead><tr>' + block.headers.map((cell) => '<th>' + escapeHtml(cell) + '</th>').join('') + '</tr></thead><tbody>' + block.rows.map((row) => '<tr>' + row.map((cell) => '<td>' + escapeHtml(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
    case 'video': return '<p><a href="https://www.youtube.com/watch?v=' + encodeURIComponent(block.videoId) + '">' + escapeHtml(block.title || 'Watch video') + '</a></p>';
  }
}

function withSeo(html: string, route: string, title: string, description: string, body: string) {
  let output = html;
  output = output.replace(/<title>.*?<\/title>/i, '<title>' + escapeHtml(title) + '</title>');
  output = output.replace(/<meta\s+name="description"[^>]*>/i, '<meta name="description" content="' + escapeHtml(description) + '" />');
  output = output.replace(/<link rel="canonical"[^>]*>/i, '<link rel="canonical" href="' + BASE_URL + route + '" />');
  output = output.replace(/<meta property="og:title"[^>]*>/i, '<meta property="og:title" content="' + escapeHtml(title) + '" />');
  output = output.replace(/<meta property="og:description"[^>]*>/i, '<meta property="og:description" content="' + escapeHtml(description) + '" />');
  return output.replace('<div id="root"></div>', '<div id="root">' + body + '</div>');
}

function renderEntry(entry: (typeof seedEntries)[number]) {
  const category = CATEGORIES.find((item) => item.key === entry.category);
  const body = entry.body.map(renderBodyBlock).join('');
  const related = entry.related_slugs
    .map((slug) => seedEntries.find((item) => item.slug === slug && item.status === 'published'))
    .filter((item): item is (typeof seedEntries)[number] => Boolean(item))
    .map((item) => '<li><a href="/entry/' + escapeHtml(item.slug) + '">' + escapeHtml(item.title) + '</a></li>')
    .join('');
  return '<main id="seo-prerender"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="' + (category?.href ?? '/') + '">' + escapeHtml(category?.pluralName ?? 'Database') + '</a></nav><article><header><p>' + escapeHtml(category?.pluralName ?? 'GTA VI Guide') + '</p><h1>' + escapeHtml(entry.title) + '</h1><p>' + escapeHtml(entry.excerpt) + '</p>' + (entry.image_url ? '<img src="' + escapeHtml(entry.image_url) + '" alt="' + escapeHtml(entry.image_alt ?? entry.title) + '" />' : '') + '</header><div class="article-content">' + body + '</div>' + (related ? '<section><h2>Related GTA 6 Guides</h2><ul>' + related + '</ul></section>' : '') + '</article></main>';
}

function renderCategory(category: (typeof CATEGORIES)[number], published: typeof seedEntries) {
  const entries = published.filter((entry) => entry.category === category.key);
  const links = entries.map((entry) => '<li><article><h2><a href="/entry/' + escapeHtml(entry.slug) + '">' + escapeHtml(entry.title) + '</a></h2><p>' + escapeHtml(entry.meta_description || entry.excerpt) + '</p></article></li>').join('');
  return '<main id="seo-prerender"><nav aria-label="Breadcrumb"><a href="/">Home</a> / ' + escapeHtml(category.pluralName) + '</nav><header><h1>' + escapeHtml(category.sectionTitle) + '</h1><p>' + escapeHtml(category.sectionIntro) + '</p></header><section><h2>Published ' + escapeHtml(category.pluralName) + ' Guides</h2>' + (links ? '<ul>' + links + '</ul>' : '<p>Our editors are preparing this section. Published entries will appear here after editorial review.</p>') + '</section><p><a href="/">Return to the GTA VI database homepage</a></p></main>';
}

function sitemapPlugin() {
  return {
    name: 'generate-prerendered-routes-sitemap-robots',
    apply: 'build' as const,
    closeBundle() {
      const published = seedEntries.filter((entry) => entry.status === 'published')
        .sort((a, b) => (a.sort_order ?? 9999) - (b.sort_order ?? 9999));
      const out = path.resolve(__dirname, 'dist');
      mkdirSync(out, { recursive: true });
      const template = readFileSync(path.join(out, 'index.html'), 'utf8');

      const categoryLinks = CATEGORIES.map((category) => '<li><a href="' + escapeHtml(category.href) + '">' + escapeHtml(category.pluralName) + '</a></li>').join('');
      const articleLinks = published.slice(0, 30).map((entry) => '<li><a href="/entry/' + escapeHtml(entry.slug) + '">' + escapeHtml(entry.title) + '</a><p>' + escapeHtml(entry.meta_description || entry.excerpt) + '</p></li>').join('');
      const home = '<main id="seo-prerender"><header><a href="/" aria-label="EditSFieldAI home">EditSFieldAI</a><nav aria-label="Main navigation"><ul>' + categoryLinks + '</ul></nav></header><section><p>The GTA VI Knowledge Platform</p><h1>The Complete GTA 6 Guide &amp; Database</h1><p>EditSFieldAI is an independent editorial knowledge base for Grand Theft Auto VI, covering character biographies, mission walkthroughs, the Leonida map, vehicles, gameplay guides, and confirmed news. Each entry is reviewed and separates confirmed information from speculation.</p></section><section><h2>Explore the GTA VI Database</h2><ul>' + categoryLinks + '</ul></section><section><h2>Published GTA 6 Guides &amp; Articles</h2><ul>' + (articleLinks || '<li>New editorial entries are being prepared for publication.</li>') + '</ul></section><section><h2>Editorial Standards</h2><p>Entries are reviewed for originality, accuracy, sourcing, useful detail, and readability.</p></section></main>';
      writeFileSync(path.join(out, 'index.html'), withSeo(template, '/', 'GTA 6 Guide, Database & Wiki – Characters, Missions, Map | EditSFieldAI', 'The complete GTA 6 knowledge base: character biographies, mission walkthroughs, the Leonida map, vehicles, guides, and confirmed news.', home));

      for (const category of CATEGORIES) {
        const route = category.href;
        const target = path.join(out, route.replace(/^\//, ''), 'index.html');
        mkdirSync(path.dirname(target), { recursive: true });
        const title = 'GTA 6 ' + category.pluralName + ' – Complete Database & Guides | EditSFieldAI';
        writeFileSync(target, withSeo(template, route, title, category.sectionIntro.slice(0, 155), renderCategory(category, published)));
      }

      for (const entry of published) {
        const route = '/entry/' + entry.slug;
        const target = path.join(out, 'entry', entry.slug, 'index.html');
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, withSeo(template, route, entry.seo_title || entry.title, entry.meta_description || entry.excerpt, renderEntry(entry)));
      }

      const urls = [
        { loc: BASE_URL + '/', priority: '1.0' },
        ...CATEGORIES.map((category) => ({ loc: BASE_URL + category.href, priority: '0.8' })),
        ...published.map((entry) => ({ loc: BASE_URL + '/entry/' + entry.slug, priority: '0.6' })),
        { loc: BASE_URL + '/legal', priority: '0.4' },
        { loc: BASE_URL + '/privacy-policy', priority: '0.4' },
        { loc: BASE_URL + '/terms-of-use', priority: '0.4' },
        { loc: BASE_URL + '/disclaimer', priority: '0.4' },
        { loc: BASE_URL + '/search', priority: '0.3' },
      ];
      const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map((url) => '  <url><loc>' + url.loc + '</loc><priority>' + url.priority + '</priority></url>').join('\n') + '\n</urlset>\n';
      const robots = 'User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ' + BASE_URL + '/sitemap.xml\n';
      writeFileSync(path.join(out, 'sitemap.xml'), sitemap);
      writeFileSync(path.join(out, 'robots.txt'), robots);
      console.log('Prerendered homepage, ' + CATEGORIES.length + ' categories and ' + published.length + ' published articles; generated sitemap.xml and robots.txt');
    },
  };
}

export default defineConfig({
  plugins: [react(), sitemapPlugin()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
});
