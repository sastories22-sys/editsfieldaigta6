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


      const staticPages = [
        {
          route: '/contact',
          title: 'Contact Us | EditSFieldAI',
          description: 'Contact EditSFieldAI about GTA VI guide corrections, outdated information, broken links, privacy requests, or general questions.',
          body: '<main id="seo-prerender"><nav><a href="/">Home</a> / Contact Us</nav><article><h1>Contact Us</h1><p>Spotted an outdated detail, an incorrect entry, or a broken link in our Grand Theft Auto VI database? Have a question about the website? Send us a message. We welcome specific feedback that helps us review and improve our pages.</p><h2>What you can contact us about</h2><ul><li>Corrections to character, mission, location, vehicle, or guide pages.</li><li>Outdated information or broken links.</li><li>Privacy requests and copyright concerns.</li><li>General questions about EditSFieldAI.</li></ul><h2>Email</h2><p><a href="mailto:support@editsfieldai.online">support@editsfieldai.online</a></p><p>EditSFieldAI is an independent fan-created GTA VI information resource. It is not affiliated with Rockstar Games or Take-Two Interactive.</p><p><a href="https://www.rockstargames.com/VI">Official Rockstar Games GTA VI website</a> · <a href="https://gta.fandom.com/wiki/Main_Page">GTA Wiki on Fandom (community resource)</a></p></article></main>',
        },
        {
          route: '/privacy-policy',
          title: 'Privacy Policy | EditSFieldAI',
          description: 'How EditSFieldAI handles contact messages, technical information, browser storage, embedded videos, hosting services, and advertising technologies.',
          body: '<main id="seo-prerender"><nav><a href="/">Home</a> / <a href="/legal">Legal</a> / Privacy Policy</nav><article><h1>Privacy Policy</h1><p>Effective date: December 14, 2026</p><h2>About this policy</h2><p>This Privacy Policy explains how EditSFieldAI handles information when you visit editsfieldai.online. The Site is an independent informational website about Grand Theft Auto VI.</p><h2>Information you provide</h2><p>If you contact us, your email application may send us the name, email address, subject, and message you choose to include. Contact us at support@editsfieldai.online.</p><h2>Technical information</h2><p>Our hosting, database, security, and infrastructure providers may process IP addresses, browser and device details, requested pages, referring pages, and request timestamps to deliver and protect the Site. The Site uses Vercel hosting and Supabase database services.</p><h2>Cookies and browser storage</h2><p>The Site stores your optional-media preference in your browser so it can remember whether you accepted or declined optional embedded media. Embedded YouTube content may process information under YouTube policies when loaded or used.</p><h2>Advertising and Google AdSense</h2><p>If Google AdSense or another advertising service is enabled, Google and other third-party vendors may use cookies, web beacons, IP addresses, or similar identifiers to serve, measure, and personalize ads. Learn more at <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites or apps that use its services</a>. Manage personalization at <a href="https://adssettings.google.com/">Google Ads Settings</a> or review <a href="https://www.aboutads.info/choices/">aboutads.info/choices</a>.</p><h2>Privacy requests</h2><p>Depending on applicable law, you may request access to, correction of, or deletion of personal information. Email support@editsfieldai.online.</p><p><a href="https://www.rockstargames.com/VI">Rockstar Games GTA VI</a> · <a href="https://gta.fandom.com/wiki/Main_Page">GTA Wiki on Fandom (community resource)</a></p></article></main>',
        },
        {
          route: '/terms-of-use',
          title: 'Terms of Use | EditSFieldAI',
          description: 'Terms that apply when you browse EditSFieldAI, an independent Grand Theft Auto VI information and fan-reference website.',
          body: '<main id="seo-prerender"><nav><a href="/">Home</a> / <a href="/legal">Legal</a> / Terms of Use</nav><article><h1>Terms of Use</h1><p>Effective date: December 14, 2026</p><h2>About EditSFieldAI</h2><p>EditSFieldAI is an independent informational website about Grand Theft Auto VI. It is not affiliated with, authorized by, endorsed by, sponsored by, or officially connected to Rockstar Games or Take-Two Interactive.</p><h2>Informational content</h2><p>The Site publishes independent articles, database entries, guides, explanations, and commentary for general informational and entertainment purposes. Information may change or become outdated. We do not guarantee that every page is complete, accurate, or current.</p><h2>Acceptable use</h2><p>You may use the Site for lawful personal and informational purposes. You may not disrupt the Site, attempt unauthorized access, introduce malware, misrepresent the Site as official, or republish substantial original content without permission.</p><h2>Intellectual property</h2><p>Original writing, layout, design, and compilation created for EditSFieldAI are protected by applicable laws. Third-party names, logos, and marks remain the property of their respective owners.</p><h2>Third-party links and advertising</h2><p>External websites and advertising providers operate independently. We do not control or endorse every third-party service or advertisement.</p><h2>No warranties and liability</h2><p>The Site is provided on an as-is and as-available basis. To the fullest extent permitted by law, we disclaim warranties and liability that cannot otherwise be excluded under applicable law.</p><h2>Contact</h2><p>Questions about these terms: <a href="mailto:support@editsfieldai.online">support@editsfieldai.online</a>.</p><p><a href="https://www.rockstargames.com/VI">Rockstar Games GTA VI</a> · <a href="https://gta.fandom.com/wiki/Main_Page">GTA Wiki on Fandom (community resource)</a></p></article></main>',
        },
        {
          route: '/disclaimer',
          title: 'Disclaimer | EditSFieldAI',
          description: 'Independent-project notice, information limitations, source approach, trademark notice, and third-party disclosures for EditSFieldAI.',
          body: '<main id="seo-prerender"><nav><a href="/">Home</a> / <a href="/legal">Legal</a> / Disclaimer</nav><article><h1>Disclaimer</h1><p>Effective date: December 14, 2026</p><h2>Independent website</h2><p>EditSFieldAI is an independent fan-created informational website about Grand Theft Auto VI. It is not affiliated with, authorized by, endorsed by, sponsored by, or officially connected to Rockstar Games or Take-Two Interactive.</p><h2>Informational purpose and accuracy</h2><p>The Site provides independent guides, database entries, explanations, comparisons, and commentary for general informational and entertainment purposes. Information may be incomplete, outdated, or contain errors. We aim to distinguish official information from analysis and community reporting.</p><h2>No official support</h2><p>EditSFieldAI does not provide Rockstar account support, purchase assistance, refunds, console support, or official technical assistance.</p><h2>Copyright, images, and trademarks</h2><p>Third-party images, videos, trademarks, logos, and other materials remain the property of their respective rights holders. Rights concerns can be sent to support@editsfieldai.online.</p><h2>External links and advertising</h2><p>External links and third-party advertising are provided for reference or to support the Site. Their presence does not mean EditSFieldAI endorses every linked service or advertised product.</p><h2>Corrections</h2><p>Send correction reports and source links to <a href="mailto:support@editsfieldai.online">support@editsfieldai.online</a>.</p><p><a href="https://www.rockstargames.com/VI">Rockstar Games GTA VI</a> · <a href="https://gta.fandom.com/wiki/Main_Page">GTA Wiki on Fandom (community resource)</a></p></article></main>',
        },
      ];
      for (const page of staticPages) {
        const target = path.join(out, page.route.replace(/^\\//, ''), 'index.html');
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, withSeo(template, page.route, page.title, page.description, page.body));
      }

      const urls = [
        { loc: BASE_URL + '/', priority: '1.0' },
        ...CATEGORIES.map((category) => ({ loc: BASE_URL + category.href, priority: '0.8' })),
        ...published.map((entry) => ({ loc: BASE_URL + '/entry/' + entry.slug, priority: '0.6' })),
        { loc: BASE_URL + '/contact', priority: '0.5' },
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
      console.log('Prerendered homepage, ' + CATEGORIES.length + ' categories, ' + published.length + ' published articles, and contact/legal pages; generated sitemap.xml and robots.txt');
    },
  };
}

export default defineConfig({
  plugins: [react(), sitemapPlugin()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
});
