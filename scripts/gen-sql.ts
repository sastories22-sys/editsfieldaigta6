import { seedEntries } from '../src/data/seed';
import { writeFileSync } from 'fs';

const checklist = {
  original: true,
  introduction: true,
  detailed: true,
  sources: true,
  images: true,
  accurate: true,
  uniqueMeta: true,
  internalLinks: true,
  mobileReady: true,
  beyondElsewhere: true,
};

function sqlText(s: string): string {
  return `'${s.replace(/'/g, "''")}'`;
}

function sqlJson(v: unknown): string {
  return `${sqlText(JSON.stringify(v))}::jsonb`;
}

const values = seedEntries.map((e, i) => {
  const status = e.status ?? 'published';
  return `(
  ${sqlText(e.slug)},
  ${sqlText(e.category)},
  ${sqlText(e.title)},
  ${sqlText(e.seo_title)},
  ${sqlText(e.meta_description!)},
  ${sqlText(e.excerpt)},
  ${e.image_url ? sqlText(e.image_url) : 'null'},
  ${e.image_alt ? sqlText(e.image_alt) : 'null'},
  ${sqlJson(e.body)},
  ${sqlJson(e.fields)},
  ARRAY[${e.related_slugs.map(sqlText).join(',')}]::text[],
  ${sqlText(status)},
  ${sqlJson(checklist)},
  ${e.featured ? 'true' : 'false'},
  ${i},
  ${status === 'published' ? 'now()' : 'null'}
)`;
});

const sql = `INSERT INTO entries (slug, category, title, seo_title, meta_description, excerpt, image_url, image_alt, body, fields, related_slugs, status, quality_checklist, featured, sort_order, published_at)
VALUES
${values.join(',\n')}
ON CONFLICT (slug) DO NOTHING;`;

writeFileSync('scripts/seed-output.sql', sql);
console.log(`Wrote scripts/seed-output.sql with ${values.length} rows.`);
