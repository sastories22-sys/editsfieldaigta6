import { useEffect, useMemo, useState } from 'react';
import { fetchAllPublished, type DbEntry } from '@/lib/supabase';

let cache: DbEntry[] | null = null;
let cachePromise: Promise<DbEntry[]> | null = null;

export function invalidateSearchCache() {
  cache = null;
  cachePromise = null;
}

async function loadEntries(): Promise<DbEntry[]> {
  if (cache) return cache;
  if (!cachePromise) {
    cachePromise = fetchAllPublished().then((rows) => {
      cache = rows;
      return rows;
    });
  }
  return cachePromise;
}

export interface SearchHit extends DbEntry {
  score: number;
  matchedIn: string;
}

function scoreEntry(entry: DbEntry, q: string): { score: number; matchedIn: string } {
  const title = entry.title.toLowerCase();
  const excerpt = (entry.excerpt || '').toLowerCase();
  const category = entry.category.toLowerCase();
  const fieldsText = Object.values(entry.fields)
    .map((v) => (typeof v === 'string' || typeof v === 'number' ? String(v) : ''))
    .join(' ')
    .toLowerCase();

  let score = 0;
  let matchedIn = '';
  if (title === q) {
    score += 100;
    matchedIn = 'title';
  } else if (title.includes(q)) {
    score += 50 + (title.startsWith(q) ? 20 : 0);
    matchedIn = 'title';
  }
  if (excerpt.includes(q)) {
    score += 15;
    if (!matchedIn) matchedIn = 'description';
  }
  if (category.includes(q)) {
    score += 10;
    if (!matchedIn) matchedIn = 'category';
  }
  if (fieldsText.includes(q)) {
    score += 5;
    if (!matchedIn) matchedIn = 'details';
  }
  for (const word of q.split(/\s+/).filter(Boolean)) {
    if (word.length < 2) continue;
    if (title.includes(word)) score += 8;
    if (excerpt.includes(word)) score += 3;
  }
  return { score, matchedIn };
}

export function useSearch(query: string) {
  const [entries, setEntries] = useState<DbEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadEntries()
      .then((rows) => {
        if (!cancelled) setEntries(rows);
      })
      .catch(() => {
        if (!cancelled) setError('Could not load the database. Please try again.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return entries
      .map((e) => {
        const { score, matchedIn } = scoreEntry(e, q);
        return { ...e, score, matchedIn };
      })
      .filter((e) => e.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [entries, query]);

  return { results, loading, error };
}
