import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CheckSquare, Square, Star, RefreshCw } from 'lucide-react';
import { Section } from '@/components/Section';
import { QUALITY_CHECKLIST_ITEMS } from '@/data/seed';
import {
  fetchAllEntriesAdmin,
  type DbEntry,
} from '@/lib/supabase';
import { supabase } from '@/lib/supabase';
import { invalidateSearchCache } from '@/hooks/useSearch';

const STATUSES: { value: DbEntry['status']; label: string }[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'in_review', label: 'In Review' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
];

type Checklist = Record<string, boolean>;

function allChecked(c: Checklist): boolean {
  return QUALITY_CHECKLIST_ITEMS.every((item) => c[item.key] === true);
}

export default function AdminPage() {
  const [entries, setEntries] = useState<DbEntry[]>([]);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const admin = session?.user?.app_metadata?.role === 'admin';
      setIsAdmin(admin);
      setAuthError(session && !admin ? 'This account does not have administrator access.' : null);
      setAuthLoading(false);
    });
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setAuthError(error.message);
      const admin = data.session?.user?.app_metadata?.role === 'admin';
      setIsAdmin(admin);
      if (data.session && !admin) setAuthError('This account does not have administrator access.');
      setAuthLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setSigningIn(true);
    setAuthError(null);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setAuthError(error.message);
    setSigningIn(false);
  }

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setIsAdmin(false);
    setPassword('');
  }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchAllEntriesAdmin();
      setEntries(rows);
    } catch {
      setError('Could not load entries. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin]);

  async function updateEntry(slug: string, patch: Partial<DbEntry>) {
    setSavingId(slug);
    setNotice(null);
    if (!supabase) {
      setSavingId(null);
      setError('The editorial database is not configured for this deployment.');
      return;
    }
    const { error: err } = await supabase.from('entries').update(patch).eq('slug', slug);
    setSavingId(null);
    if (err) {
      setError('Save failed: ' + err.message);
      return;
    }
    invalidateSearchCache();
    setNotice('Saved. Changes are live.');
    load();
  }

  async function toggleFeatured(entry: DbEntry) {
    await updateEntry(entry.slug, { featured: !entry.featured });
  }

  function toggleCheck(entry: DbEntry, key: string) {
    const next: Checklist = { ...entry.quality_checklist, [key]: !entry.quality_checklist[key] };
    updateEntry(entry.slug, { quality_checklist: next });
  }

  function setStatus(entry: DbEntry, status: DbEntry['status']) {
    if (status === 'published' && !allChecked(entry.quality_checklist)) {
      setNotice('Complete the full quality checklist before publishing.');
      return;
    }
    updateEntry(entry.slug, {
      status,
      ...(status === 'published' ? { published_at: new Date().toISOString() } : {}),
    });
  }

  if (authLoading) {
    return <Section><p className="py-12 text-center text-sm text-sand-300">Checking admin access...</p></Section>;
  }

  if (!isAdmin) {
    return (
      <Section>
        <div className="mx-auto mt-12 max-w-md rounded-2xl border border-white/10 bg-ink-900/70 p-6">
          <h1 className="text-2xl font-extrabold text-white">Admin sign in</h1>
          <p className="mt-2 text-sm text-sand-300">Sign in with an account that has the administrator role.</p>
          {authError && <p role="alert" className="mt-4 rounded-lg border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">{authError}</p>}
          {!supabase && <p role="alert" className="mt-4 text-sm text-red-200">The authentication service is not configured.</p>}
          <form onSubmit={signIn} className="mt-5 space-y-4">
            <label className="block text-sm text-sand-200">
              Email
              <input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-white/15 bg-ink-950 px-3 py-2 text-white" />
            </label>
            <label className="block text-sm text-sand-200">
              Password
              <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-white/15 bg-ink-950 px-3 py-2 text-white" />
            </label>
            <button type="submit" disabled={!supabase || signingIn} className="w-full rounded-lg bg-miami-500 px-4 py-2.5 font-semibold text-white disabled:opacity-50">
              {signingIn ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </Section>
    );
  }

  const publishedCount = entries.filter((e) => e.status === 'published').length;
  const reviewCount = entries.filter((e) => e.status === 'in_review').length;

  return (
    <Section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Editorial CMS</h1>
          <p className="mt-2 max-w-2xl text-sm text-sand-300">
            Manage the content workflow: entries move from Draft to In Review to Published,
            and publishing requires the full ten-point quality checklist. Featured entries
            appear first on their homepage sections.
          </p>
        </div>
        <div className="flex items-center gap-2">
        <button type="button" onClick={signOut} className="rounded-full border border-white/20 px-4 py-2 text-sm text-sand-200 hover:border-red-400/60">Sign out</button>
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-sand-200 hover:border-miami-400/60 transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh
        </button>
        </div>
      </div>

      {notice && (
        <p className="mt-6 rounded-xl border border-miami-400/30 bg-miami-400/10 px-4 py-3 text-sm text-miami-200">
          {notice}
        </p>
      )}
      {error && (
        <p className="mt-6 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STATUSES.map((s) => {
          const n = entries.filter((e) => e.status === s.value).length;
          return (
            <div key={s.value} className="rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3">
              <p className="text-2xl font-bold text-white">{n}</p>
              <p className="text-xs text-sand-400">{s.label}</p>
            </div>
          );
        })}
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-sand-400">Loading entries...</p>
      ) : (
        <div className="mt-8 space-y-4">
          {entries.map((entry) => {
            const checked = Object.values(entry.quality_checklist).filter(Boolean).length;
            const canPublish = allChecked(entry.quality_checklist);
            return (
              <article
                key={entry.slug}
                className="rounded-2xl border border-white/10 bg-ink-900/60 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-semibold text-white">
                      {entry.title}
                      {entry.featured && (
                        <Star className="ml-2 inline h-4 w-4 fill-yellow-400 text-yellow-400" />
                      )}
                    </h2>
                    <p className="mt-0.5 text-xs text-sand-500">
                      /{entry.category}/{entry.slug} &middot; {checked}/10 quality checks
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={entry.status}
                      onChange={(e) => setStatus(entry, e.target.value as DbEntry['status'])}
                      className="rounded-lg border border-white/15 bg-ink-950 px-3 py-1.5 text-sm text-sand-200 focus:border-miami-400 focus:outline-none"
                      aria-label={`Status for ${entry.title}`}
                    >
                      {STATUSES.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => toggleFeatured(entry)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-sm text-sand-200 hover:border-yellow-400/60 transition-colors"
                    >
                      <Star className={`h-4 w-4 ${entry.featured ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                      {entry.featured ? 'Featured' : 'Feature'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatus(entry, 'published')}
                      disabled={!canPublish || savingId === entry.slug}
                      className="rounded-lg bg-miami-500 px-3 py-1.5 text-sm font-semibold text-white transition-colors enabled:hover:bg-miami-400 disabled:cursor-not-allowed disabled:opacity-40"
                      title={canPublish ? 'Publish this entry' : 'Complete the quality checklist first'}
                    >
                      {savingId === entry.slug ? 'Saving...' : 'Publish'}
                    </button>
                  </div>
                </div>

                <details className="mt-3">
                  <summary className="cursor-pointer text-sm text-miami-300 hover:text-miami-200">
                    Quality checklist ({checked}/10)
                  </summary>
                  <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {QUALITY_CHECKLIST_ITEMS.map((item) => {
                      const on = entry.quality_checklist[item.key] === true;
                      return (
                        <li key={item.key}>
                          <button
                            type="button"
                            onClick={() => toggleCheck(entry, item.key)}
                            className="flex w-full items-start gap-2 rounded-lg border border-white/10 px-3 py-2 text-left text-sm text-sand-200 hover:border-miami-400/40 transition-colors"
                          >
                            {on ? (
                              <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            ) : (
                              <Square className="mt-0.5 h-4 w-4 shrink-0 text-sand-500" />
                            )}
                            {item.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              </article>
            );
          })}
        </div>
      )}

      <p className="mt-8 text-xs text-sand-500">
        {publishedCount} published &middot; {reviewCount} in review. Word count is never
        used as a quality measure: a short page that fully answers a question is valid,
        and a long page with repetition is not.
      </p>
    </Section>
  );
}
