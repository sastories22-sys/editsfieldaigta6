import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Section, EmptyState } from '@/components/Section';
import EntryCard from '@/components/EntryCard';
import { useSearch } from '@/hooks/useSearch';
import { useSeo } from '@/App';

const SUGGESTIONS = ['Lucia Caminos', 'Vice City', 'missions', 'cheats', 'wildlife', 'GTA 6 map'];

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const [input, setInput] = useState(query);
  const { results, loading, error } = useSearch(query);

  useSeo(
    query
      ? `Search: ${query} – GTA 6 Database | EditSFieldAI`
      : 'Search the GTA 6 Database | EditSFieldAI',
    'Search every published entry in the EditSFieldAI GTA VI knowledge base: characters, missions, vehicles, locations, guides, cheats, wildlife, and more.',
    '/search',
  );

  useEffect(() => {
    setInput(query);
  }, [query]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setParams(input.trim() ? { q: input.trim() } : {});
  }

  return (
    <Section>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
        Search the GTA 6 Database
      </h1>
      <p className="mt-3 max-w-2xl text-sand-300">
        Search across every published entry: characters, missions, vehicles, locations,
        guides, cheats, wildlife, and news. Results are ranked by relevance to what you
        typed.
      </p>

      <form onSubmit={submit} className="mt-6 flex max-w-xl gap-2" role="search">
        <label htmlFor="search-page-input" className="sr-only">
          Search the GTA VI database
        </label>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-sand-400" />
          <input
            id="search-page-input"
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search the database..."
            className="w-full rounded-full border border-white/15 bg-white/5 py-3 pl-12 pr-4 text-sm text-white placeholder:text-sand-500 focus:border-miami-400 focus:outline-none focus:ring-2 focus:ring-miami-400/30"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-miami-500 px-6 py-3 text-sm font-semibold text-white hover:bg-miami-400 transition-colors"
        >
          Search
        </button>
      </form>

      {!query && (
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-sand-400">Try:</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setParams({ q: s })}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sand-200 hover:border-miami-400/50 hover:text-miami-300 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {loading && <p className="mt-8 text-sm text-sand-400">Loading the database...</p>}
      {error && (
        <p className="mt-8 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      {query && !loading && !error && (
        <>
          <p className="mt-8 text-sm text-sand-400" aria-live="polite">
            {results.length > 0
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for &ldquo;${query}&rdquo;`
              : `No results for &ldquo;${query}&rdquo;`}
          </p>
          {results.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.slice(0, 24).map((r) => (
                <EntryCard key={r.slug} entry={r} />
              ))}
            </div>
          ) : (
            <EmptyState message="Nothing matched that search. Try a character name like 'Lucia', a place like 'Vice City', or a broader term like 'missions'." />
          )}
        </>
      )}

      {!query && !loading && (
        <div className="mt-10">
          <Link to="/" className="text-sm font-semibold text-miami-300 hover:text-miami-200">
            Or browse the full database from the homepage
          </Link>
        </div>
      )}
    </Section>
  );
}
