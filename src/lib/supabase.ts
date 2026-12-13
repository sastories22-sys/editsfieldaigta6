import { createClient } from '@supabase/supabase-js';
import { QUALITY_CHECKLIST_ITEMS, seedEntries } from '@/data/seed';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  : null;

export interface DbEntry {
  id: string;
  slug: string;
  category: string;
  title: string;
  seo_title: string | null;
  meta_description: string | null;
  excerpt: string | null;
  image_url: string | null;
  image_alt: string | null;
  body: unknown;
  fields: Record<string, unknown>;
  related_slugs: string[];
  status: string;
  quality_checklist: Record<string, boolean>;
  featured: boolean;
  sort_order: number;
  published_at: string | null;
  updated_at: string;
}

export interface FeaturedItem {
  id: string;
  entry_slug: string;
  section: string;
}

const localUpdatedAt = '2026-12-12T00:00:00.000Z';
const localChecklist = Object.fromEntries(
  QUALITY_CHECKLIST_ITEMS.map(({ key }) => [key, true]),
) as Record<string, boolean>;
const localEntries: DbEntry[] = seedEntries.map((entry, index) => ({
  id: `local-${entry.slug}`,
  slug: entry.slug,
  category: entry.category,
  title: entry.title,
  seo_title: entry.seo_title,
  meta_description: entry.meta_description,
  excerpt: entry.excerpt,
  image_url: entry.image_url ?? null,
  image_alt: entry.image_alt ?? null,
  body: entry.body,
  fields: entry.fields,
  related_slugs: entry.related_slugs,
  status: entry.status ?? 'published',
  quality_checklist: localChecklist,
  featured: entry.featured ?? false,
  sort_order: entry.sort_order ?? index,
  published_at: localUpdatedAt,
  updated_at: localUpdatedAt,
}));

function localPublishedByCategory(category: string, limit: number): DbEntry[] {
  return localEntries
    .filter((entry) => entry.category === category && entry.status === 'published')
    .sort((a, b) => a.sort_order - b.sort_order)
    .slice(0, limit);
}

function localPublishedEntry(slug: string): DbEntry | null {
  return localEntries.find((entry) => entry.slug === slug && entry.status === 'published') ?? null;
}

function localRelated(slugs: string[]): DbEntry[] {
  return localEntries.filter((entry) => entry.status === 'published' && slugs.includes(entry.slug));
}

export async function fetchPublishedByCategory(
  category: string,
  limit = 12,
): Promise<DbEntry[]> {
  if (!supabase) return localPublishedByCategory(category, limit);
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .eq('category', category)
    .eq('status', 'published')
    .order('sort_order')
    .limit(limit);
  if (error) return localPublishedByCategory(category, limit);
  return (data ?? []) as DbEntry[];
}

export async function fetchPublishedFeatured(limit = 24): Promise<DbEntry[]> {
  if (!supabase) return localEntries.filter((entry) => entry.status === 'published' && entry.featured).slice(0, limit);
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .eq('status', 'published')
    .eq('featured', true)
    .order('sort_order')
    .limit(limit);
  if (error) return localEntries.filter((entry) => entry.status === 'published' && entry.featured).slice(0, limit);
  return (data ?? []) as DbEntry[];
}

export async function fetchEntry(slug: string): Promise<DbEntry | null> {
  if (!supabase) return localPublishedEntry(slug);
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();
  if (error) return localPublishedEntry(slug);
  return (data as DbEntry) ?? null;
}

export async function fetchRelated(slugs: string[]): Promise<DbEntry[]> {
  if (slugs.length === 0) return [];
  if (!supabase) return localRelated(slugs);
  const { data, error } = await supabase
    .from('entries')
    .select('slug, title, category, excerpt, fields, image_url, image_alt, status')
    .in('slug', slugs)
    .eq('status', 'published');
  if (error) return localRelated(slugs);
  return (data ?? []) as DbEntry[];
}

export async function fetchAllPublished(): Promise<DbEntry[]> {
  if (!supabase) return localEntries.filter((entry) => entry.status === 'published');
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .eq('status', 'published')
    .order('sort_order');
  if (error) return localEntries.filter((entry) => entry.status === 'published');
  return (data ?? []) as DbEntry[];
}

export async function fetchAllEntriesAdmin(): Promise<DbEntry[]> {
  if (!supabase) throw new Error('The editorial database is not configured for this deployment.');
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as DbEntry[];
}
