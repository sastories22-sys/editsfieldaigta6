import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, ShieldCheck, BookOpen, Map as MapIcon, Sparkles } from 'lucide-react';
import { Section, SectionHeader, EmptyState } from '@/components/Section';
import EntryCard from '@/components/EntryCard';
import { OrganizationJsonLd, WebSiteJsonLd } from '@/components/JsonLd';
import { CATEGORIES } from '@/lib/categories';
import { fetchPublishedByCategory, type DbEntry } from '@/lib/supabase';
import { useSeo } from '@/App';

// Homepage sections in the required order. Each drives a database-backed
// section on the page; categories without published entries render an
// honest empty state instead of fake cards.
const SECTION_ORDER: string[] = [
  'characters',
  'missions',
  'vehicles',
  'locations',
  'guides',
  'cheats',
  'animals',
  'businesses',
  'streamers',
  'comparisons',
  'faqs',
  'articles',
  'discoveries',
  'technical',
];

const GUIDES_SECTION_NOTE: Record<string, string> = {
  guides: 'Covering the mechanics questions players ask most, from how the two protagonists work to how the wanted system behaves in a dense city.',
};

const SECTION_IDS: Record<string, string> = {
  characters: 'characters',
  missions: 'missions',
  vehicles: 'vehicles',
  locations: 'map',
  guides: 'guides',
  cheats: 'cheats',
  animals: 'animals',
  businesses: 'businesses',
  streamers: 'streamers',
  comparisons: 'comparison',
  faqs: 'faq',
  articles: 'articles',
};

function CategoryPreview({ category, entries }: { category: string; entries: DbEntry[] }) {
  const meta = CATEGORIES.find((c) => c.key === category);
  if (!meta) return null;
  return (
    <Section id={SECTION_IDS[category]}>
      <SectionHeader
        title={meta.sectionTitle}
        intro={meta.sectionIntro}
        exploreHref={meta.href}
        exploreLabel={meta.exploreLabel}
      />
      {entries.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <EntryCard key={entry.slug} entry={entry} />
          ))}
        </div>
      ) : (
        <EmptyState
          message={`Our editors are preparing the ${meta.pluralName} section. Published entries will appear here as soon as they pass the editorial quality review.`}
        />
      )}
      {GUIDES_SECTION_NOTE[category] && (
        <p className="mt-4 text-sm text-sand-400">{GUIDES_SECTION_NOTE[category]}</p>
      )}
    </Section>
  );
}

export default function HomePage() {
  const [byCategory, setByCategory] = useState<Record<string, DbEntry[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useSeo(
    'GTA 6 Guide, Database & Wiki – Characters, Missions, Map | EditSFieldAI',
    'The complete GTA 6 knowledge base: character biographies, mission walkthroughs, the full Leonida map, vehicles, guides, and confirmed news. Every entry is editorially reviewed and separates fact from rumor.',
    '/',
  );

  useEffect(() => {
    let cancelled = false;
    const cats = Array.from(new Set(SECTION_ORDER));
    Promise.all(
      cats.map(async (cat) => [cat, await fetchPublishedByCategory(cat, 6)] as const),
    )
      .then((pairs) => {
        if (cancelled) return;
        setByCategory(Object.fromEntries(pairs));
      })
      .catch(() => {
        if (!cancelled) setError('Could not load the knowledge base. Please refresh the page.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const totalPublished = useMemo(
    () => Object.values(byCategory).reduce((n, rows) => n + rows.length, 0),
    [byCategory],
  );

  function onSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
    }
  }

  return (
    <>
      <OrganizationJsonLd />
      <WebSiteJsonLd />

      {/* 1. Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(236,72,153,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(34,211,238,0.12),_transparent_50%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-miami-400/30 bg-miami-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-miami-300">
              <Sparkles className="h-3.5 w-3.5" />
              The GTA VI Knowledge Platform
            </p>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              The Complete GTA 6 Guide &amp; Database
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-sand-300">
              EditSFieldAI is an editorial knowledge base for Grand Theft Auto VI:
              character biographies, mission walkthroughs, the full Leonida map,
              vehicle databases, gameplay guides, and a news timeline that tracks
              what Rockstar has actually confirmed. Every entry is written by our
              editors, reviewed before publication, and honest about the line
              between fact and expectation.
            </p>

            <form onSubmit={onSearchSubmit} className="mt-8 flex max-w-xl gap-2" role="search">
              <label htmlFor="hero-search" className="sr-only">
                Search the GTA VI database
              </label>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-sand-400" />
                <input
                  id="hero-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search characters, missions, vehicles, guides..."
                  className="w-full rounded-full border border-white/15 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-sand-500 focus:border-miami-400 focus:outline-none focus:ring-2 focus:ring-miami-400/30"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-miami-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-miami-500/30 transition-colors hover:bg-miami-400"
              >
                Search
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-sand-400">
              <span>Popular:</span>
              {['Lucia Caminos', 'GTA 6 map', 'Vice City', 'cheats'].map((term) => (
                <Link
                  key={term}
                  to={`/search?q=${encodeURIComponent(term)}`}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 hover:border-miami-400/50 hover:text-miami-300 transition-colors"
                >
                  {term}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/category/characters"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
              >
                <BookOpen className="h-4 w-4" />
                Browse Characters
              </Link>
              <Link
                to="/category/locations"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-miami-400/60"
              >
                <MapIcon className="h-4 w-4" />
                Explore the Map
              </Link>
            </div>
          </div>
        </div>
      </section>

      {error && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </p>
        </div>
      )}

      {/* 2. Explore the GTA VI Database */}
      <Section id="database">
        <SectionHeader
          title="Explore the GTA VI Database"
          intro="Everything on EditSFieldAI is organized into dedicated databases, and every section below draws from the live published catalog. Start with a category to see what our editors have verified so far."
          exploreHref="#database"
          exploreLabel="Jump to a category below"
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const count = byCategory[c.key]?.length ?? 0;
            return (
              <Link
                key={c.key}
                to={c.href}
                className="group rounded-xl border border-white/10 bg-ink-900/60 px-4 py-4 transition-all hover:-translate-y-0.5 hover:border-miami-400/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white group-hover:text-miami-300 transition-colors">
                    {c.pluralName}
                  </span>
                  <ArrowRight className="h-4 w-4 text-sand-500 group-hover:text-miami-300 group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="mt-1 text-xs text-sand-400">
                  {count > 0 ? `${count} published ${count === 1 ? 'entry' : 'entries'}` : 'In editorial preparation'}
                </p>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* 3–13. Category sections, database-driven */}
      {loading ? (
        <Section>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-2xl border border-white/10 bg-ink-900/60" />
            ))}
          </div>
        </Section>
      ) : (
        SECTION_ORDER.map((cat) => (
          <CategoryPreview key={cat} category={cat} entries={byCategory[cat] ?? []} />
        ))
      )}

      {/* 15. Latest Official Updates & Discoveries */}
      <Section id="updates" className="bg-ink-900/50">
        <SectionHeader
          title="Latest Official Updates & Discoveries"
          intro="GTA VI news moves fast and rumors move faster. Our timeline lists only official Rockstar announcements, in order, with sources. Use it to check any claim you see online: if it is not confirmed there, treat it as speculation."
          exploreHref="/category/discoveries"
          exploreLabel="Explore All Updates"
        />
        {(byCategory['discoveries']?.length ?? 0) > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(byCategory['discoveries'] ?? []).slice(0, 3).map((entry) => (
              <EntryCard key={entry.slug} entry={entry} />
            ))}
          </div>
        ) : (
          <EmptyState message="The updates timeline is being prepared. Official announcements will appear here with sources." />
        )}
      </Section>

      {/* 14. Technical & Platform Information */}
      <Section id="technical">
        <SectionHeader
          title="Technical & Platform Information"
          intro="Platforms, release timing, and performance targets, kept strictly to what Rockstar has confirmed. Know exactly what is official and what is still unknown before you pre-order."
          exploreHref="/category/technical"
          exploreLabel="Explore All Technical Info"
        />
        {(byCategory['technical']?.length ?? 0) > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(byCategory['technical'] ?? []).slice(0, 3).map((entry) => (
              <EntryCard key={entry.slug} entry={entry} />
            ))}
          </div>
        ) : (
          <EmptyState message="Technical information is being verified. Confirmed platform details will appear here." />
        )}
      </Section>

      {/* Editorial standards strip */}
      <Section className="bg-ink-900/50">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Reviewed Before Publishing',
              text: 'Nothing goes live until an editor completes a ten-point quality checklist covering originality, accuracy, sourcing, and mobile readability.',
            },
            {
              icon: BookOpen,
              title: 'Fact vs. Expectation',
              text: 'Confirmed Rockstar details are labeled as confirmed. Everything else is labeled as expectation or analysis, never mixed.',
            },
            {
              icon: Sparkles,
              title: 'Written for Players',
              text: 'We write answers to the questions players actually ask, not keyword pages. Short entries are fine when they fully answer the question.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-ink-900/70 p-6">
              <Icon className="h-6 w-6 text-miami-400" />
              <h2 className="mt-3 text-lg font-semibold text-white">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-sand-300">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-sand-400">
          {totalPublished > 0
            ? `${totalPublished} editorially reviewed entries published across the database.`
            : 'The knowledge base is being prepared. Published entries will appear here as they pass review.'}
        </p>
      </Section>
    </>
  );
}
