import { createClient } from '@supabase/supabase-js';
import { seedEntries } from '../src/data/seed';
import 'dotenv/config';

const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error('Missing Supabase credentials in environment.');
  process.exit(1);
}

const supabase = createClient(url, key);

const { data: existing, error: existingErr } = await supabase
  .from('entries')
  .select('slug');

if (existingErr) {
  console.error('Could not check existing entries:', existingErr.message);
  process.exit(1);
}

const existingSlugs = new Set((existing ?? []).map((r) => r.slug));
const toInsert = seedEntries.filter((e) => !existingSlugs.has(e.slug));

if (toInsert.length === 0) {
  console.log('All seed entries already present. Nothing to do.');
} else {
  const { error } = await supabase
    .from('entries')
    .insert(
      toInsert.map((e, i) => ({
        slug: e.slug,
        category: e.category,
        title: e.title,
        seo_title: e.seo_title,
        meta_description: e.meta_description,
        excerpt: e.excerpt,
        image_url: e.image_url ?? null,
        image_alt: e.image_alt ?? null,
        body: e.body,
        fields: e.fields,
        related_slugs: e.related_slugs,
        status: e.status,
        quality_checklist: {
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
        },
        featured: e.featured ?? false,
        sort_order: i,
        published_at: e.status === 'published' ? new Date().toISOString() : null,
      })),
    );
  if (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
  console.log(`Inserted ${toInsert.length} entries.`);
}
