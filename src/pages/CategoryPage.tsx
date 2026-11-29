import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Section, EmptyState } from '@/components/Section';
import EntryCard from '@/components/EntryCard';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CATEGORY_MAP } from '@/lib/categories';
import { fetchPublishedByCategory, type DbEntry } from '@/lib/supabase';
import { useSeo } from '@/App';

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const meta = category ? CATEGORY_MAP.get(category) : undefined;
  const [entries, setEntries] = useState<DbEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useSeo(
    meta
      ? `GTA 6 ${meta.pluralName} – Complete Database & Guides | EditSFieldAI`
      : 'Category | EditSFieldAI',
    meta
      ? meta.sectionIntro.slice(0, 155)
      : 'Browse the EditSFieldAI GTA VI knowledge base.',
    meta ? meta.href : '/',
  );

  useEffect(() => {
    if (!meta) return;
    let cancelled = false;
    setEntries(null);
    fetchPublishedByCategory(meta.key, 50)
      .then((rows) => {
        if (!cancelled) setEntries(rows);
      })
      .catch(() => {
        if (!cancelled) setError('Could not load this category. Please try again.');
      });
    return () => {
      cancelled = true;
    };
  }, [meta]);

  if (!meta) {
    return (
      <Section>
        <h1 className="text-3xl font-bold text-white">Category not found</h1>
        <p className="mt-3 text-sand-300">
          That section of the database does not exist.{' '}
          <Link to="/" className="text-miami-300 hover:underline">
            Return to the homepage
          </Link>
          .
        </p>
      </Section>
    );
  }

  return (
    <>
      <Section>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: meta.pluralName },
          ]}
        />
        <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          GTA 6 {meta.pluralName} – Complete Database
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-sand-300">
          {meta.sectionIntro}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-miami-300 hover:text-miami-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to the full database
        </Link>

        {error && (
          <p className="mt-8 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </p>
        )}

        {entries === null && !error ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-2xl border border-white/10 bg-ink-900/60" />
            ))}
          </div>
        ) : entries && entries.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((entry) => (
              <EntryCard key={entry.slug} entry={entry} />
            ))}
          </div>
        ) : entries ? (
          <EmptyState message="No published entries in this category yet. Entries appear here once they pass the editorial quality review." />
        ) : null}
      </Section>
    </>
  );
}
