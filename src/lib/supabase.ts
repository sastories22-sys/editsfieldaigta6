import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: false },
});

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

export async function fetchPublishedByCategory(
  category: string,
  limit = 12,
): Promise<DbEntry[]> {
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .eq('category', category)
    .eq('status', 'published')
    .order('sort_order')
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as DbEntry[];
}

export async function fetchPublishedFeatured(limit = 24): Promise<DbEntry[]> {
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .eq('status', 'published')
    .eq('featured', true)
    .order('sort_order')
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as DbEntry[];
}

export async function fetchEntry(slug: string): Promise<DbEntry | null> {
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();
  if (error) throw error;
  return (data as DbEntry) ?? null;
}

export async function fetchRelated(slugs: string[]): Promise<DbEntry[]> {
  if (slugs.length === 0) return [];
  const { data, error } = await supabase
    .from('entries')
    .select('slug, title, category, excerpt, fields, image_url, image_alt, status')
    .in('slug', slugs)
    .eq('status', 'published');
  if (error) throw error;
  return (data ?? []) as DbEntry[];
}

export async function fetchAllPublished(): Promise<DbEntry[]> {
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .eq('status', 'published')
    .order('sort_order');
  if (error) throw error;
  return (data ?? []) as DbEntry[];
}

export async function fetchAllEntriesAdmin(): Promise<DbEntry[]> {
  const { data, error } = await supabase
    .from('entries')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as DbEntry[];
}
