import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import { fetchPublishedByCategory } from '@/lib/supabase';
import { Section } from '@/components/Section';
import EntryCard, { RelatedLinkList } from '@/components/EntryCard';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ArticleJsonLd } from '@/components/JsonLd';
import { categoryOf } from '@/lib/categories';
import type { BodyBlock } from '@/data/seed';
import { COOKIE_CONSENT_EVENT, COOKIE_CONSENT_KEY } from '@/components/CookieConsent';
import { fetchEntry, fetchRelated, type DbEntry } from '@/lib/supabase';
import { useSeo } from '@/App';

const topicImages: Array<{ keywords: string[]; url: string }> = [
  {
    keywords: ['grassrivers', 'airboat', 'swamp', 'wetland'],
    url: 'https://www.rockstargames.com/VI/_next/static/media/Grassrivers_07.0txitddjiq5o1.jpg?akim=1&imdensity=1&imwidth=3840',
  },
  {
    keywords: ['leonida keys', 'keys', 'boat', 'watercraft', 'kayak'],
    url: 'https://www.rockstargames.com/VI/_next/static/media/Leonida_Keys_07.0z9tb69ssp4rq.jpg?akim=1&imdensity=1&imwidth=3840',
  },
  {
    keywords: ['port gellhorn', 'coastal', 'port'],
    url: 'https://www.rockstargames.com/VI/_next/static/media/Port_Gellhorn_07.053ldlg0m.2r..jpg?akim=1&imdensity=1&imwidth=3840',
  },
  {
    keywords: ['ambrosia', 'farm', 'rural', 'pickup'],
    url: 'https://www.rockstargames.com/VI/_next/static/media/Ambrosia_06.0j9c7-8nfb_xf.jpg?akim=1&imdensity=1&imwidth=3840',
  },
  {
    keywords: ['vice city', 'sports convertible', 'lowrider', 'motorcycle'],
    url: 'https://www.rockstargames.com/VI/_next/static/media/Vice_City_14.0fu8u9jh5hkg7.jpg?akim=1&imdensity=1&imwidth=3840',
  },
  {
    keywords: ['police', 'rescue', 'aircraft', 'helicopter', 'airport'],
    url: 'https://www.rockstargames.com/VI/_next/static/media/GTAVI_An_Extended_Look_poster.0ijbsha5fo1te.jpg?akim=1&imdensity=1&imwidth=3840',
  },
];

function imageForTopic(text: string, fallback?: string | null): string | undefined {
  const normalized = text.toLowerCase();
  return topicImages.find(({ keywords }) => keywords.some((keyword) => normalized.includes(keyword)))?.url ?? fallback ?? undefined;
}

function BodyBlockView({
  block,
  imageUrl,
  imageAlt,
}: {
  block: BodyBlock;
  imageUrl?: string | null;
  imageAlt: string;
}) {
  const [cookieChoice, setCookieChoice] = useState<string | null>(null);
  const itemImageAlt = `Related artwork for ${imageAlt}`;

  useEffect(() => {
    const syncChoice = () => setCookieChoice(localStorage.getItem(COOKIE_CONSENT_KEY));
    syncChoice();
    window.addEventListener(COOKIE_CONSENT_EVENT, syncChoice);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, syncChoice);
  }, []);

  switch (block.type) {
    case 'paragraph':
      return <p className="leading-relaxed text-sand-300">{block.text}</p>;
    case 'heading':
      return (
        <h2 className="pt-4 text-2xl font-bold tracking-tight text-white">{block.text}</h2>
      );
    case 'list':
      return (
        <ul className="space-y-3 text-sand-300">
          {block.items.map((item, i) => {
            const itemImageUrl = imageForTopic(item, imageUrl);
            return (
            <li
              key={i}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 leading-relaxed"
            >
              {itemImageUrl ? (
                <img
                  src={itemImageUrl}
                  alt={itemImageAlt}
                  loading="lazy"
                  className="mt-0.5 h-12 w-16 shrink-0 rounded-lg object-cover"
                />
              ) : (
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-miami-400" />
              )}
              <span>{item}</span>
            </li>
            );
          })}
        </ul>
      );
    case 'quote':
      return (
        <blockquote className="border-l-4 border-miami-500/60 bg-white/[0.03] px-5 py-4 italic text-sand-200">
          &ldquo;{block.text}&rdquo;
          {block.cite && (
            <cite className="mt-2 block text-sm not-italic text-sand-400">— {block.cite}</cite>
          )}
        </blockquote>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="min-w-full text-sm">
            <thead className="bg-white/5">
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 text-left font-semibold text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {block.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 text-sand-300">
                      {ci === 0 && imageForTopic(cell, imageUrl) ? (
                        <span className="flex min-w-44 items-center gap-3">
                          <img
                            src={imageForTopic(cell, imageUrl)}
                            alt={itemImageAlt}
                            loading="lazy"
                            className="h-10 w-14 shrink-0 rounded-md object-cover"
                          />
                          <span>{cell}</span>
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'video':
      return cookieChoice === 'accepted' ? (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900">
          <div className="relative w-full pt-[56.25%]">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(block.videoId)}`}
              title={block.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full"
            />
          </div>
          <p className="px-4 py-3 text-sm text-sand-400">
            {block.title} — plays directly on this page.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-miami-400/25 bg-miami-400/5 p-6">
          <h3 className="text-base font-semibold text-white">Optional video cookies are disabled</h3>
          <p className="mt-2 text-sm leading-relaxed text-sand-300">
            Accept optional cookies in the banner to load this verified YouTube video directly on
            the page. Your choice only controls optional embedded media.
          </p>
        </div>
      );
    default:
      return null;
  }
}

export default function EntryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [entry, setEntry] = useState<DbEntry | null>(null);
  const [related, setRelated] = useState<DbEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const body = (entry?.body ?? []) as BodyBlock[];
  const meta = entry ? categoryOf(entry.category) : undefined;

  useSeo(
    entry?.seo_title || 'Loading | EditSFieldAI',
    entry?.meta_description || 'GTA VI knowledge base entry.',
    entry ? `/entry/${entry.slug}` : '/',
  );

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setEntry(null);
    fetchEntry(slug)
      .then((row) => {
        if (cancelled) return;
        if (!row) {
          setError('This entry does not exist or has not been published yet.');
        } else {
          setEntry(row);
          return fetchRelated(row.related_slugs).then((rel) => {
            if (!cancelled) setRelated(rel);
          });
        }
      })
      .catch(() => {
        if (!cancelled) setError('Could not load this entry. Please try again.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <Section>
        <div className="h-8 w-64 animate-pulse rounded bg-ink-800" />
        <div className="mt-6 h-64 animate-pulse rounded-2xl bg-ink-900" />
      </Section>
    );
  }

  if (error || !entry) {
    return (
      <Section>
        <h1 className="text-3xl font-bold text-white">
          {error ? 'Entry unavailable' : 'Entry not found'}
        </h1>
        <p className="mt-3 text-sand-300">
          {error || 'This entry does not exist.'}{' '}
          <Link to="/" className="text-miami-300 hover:underline">
            Return to the homepage
          </Link>{' '}
          or{' '}
          <Link to="/search" className="text-miami-300 hover:underline">
            search the database
          </Link>
          .
        </p>
      </Section>
    );
  }

  const fieldEntries = Object.entries(entry.fields).filter(
    ([, v]) => typeof v === 'string' || typeof v === 'number',
  );

  return (
    <>
      <ArticleJsonLd
        title={entry.title}
        description={entry.meta_description || entry.excerpt || ''}
        slug={entry.slug}
        category={entry.category}
      />
      <Section>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            ...(meta
              ? [
                  { label: meta.pluralName, href: meta.href },
                  { label: entry.title },
                ]
              : [{ label: entry.title }]),
          ]}
        />

        <article className="mt-6 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
            {entry.title}
          </h1>
          {entry.excerpt && (
            <p className="mt-4 text-lg leading-relaxed text-sand-300">{entry.excerpt}</p>
          )}
        </article>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="max-w-3xl">
            {entry.image_url ? (
              <img
                src={entry.image_url}
                alt={entry.image_alt || entry.title}
                className="w-full rounded-2xl border border-white/10 object-cover"
              />
            ) : (
              <div className="flex h-48 w-full items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-miami-950 via-ink-900 to-flamingo-950">
                <span className="text-sm font-semibold uppercase tracking-widest text-miami-300/70">
                  {meta?.pluralName ?? entry.category}
                </span>
              </div>
            )}

            <div className="mt-8 space-y-5">
              {body.map((block, i) => (
                <BodyBlockView
                  key={i}
                  block={block}
                  imageUrl={entry.image_url}
                  imageAlt={entry.image_alt || entry.title}
                />
              ))}
            </div>

            {related.length > 0 && (
              <div className="mt-12 rounded-2xl border border-white/10 bg-ink-900/60 p-6">
                <h2 className="text-lg font-semibold text-white">Related in the database</h2>
                <p className="mt-1 text-sm text-sand-400">
                  Hand-picked internal links to entries that connect with this one.
                </p>
                <div className="mt-4">
                  <RelatedLinkList entries={related} />
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-sand-400">
                Quick Facts
              </h2>
              <dl className="mt-4 space-y-3">
                {fieldEntries.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs uppercase tracking-wide text-sand-500">
                      {k.replace(/_/g, ' ')}
                    </dt>
                    <dd className="text-sm text-sand-200">{String(v)}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl border border-miami-400/25 bg-miami-400/5 p-5">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-miami-300" />
                <p className="text-sm leading-relaxed text-sand-300">
                  This page separates confirmed Rockstar information from expectation.
                  Details marked as confirmed come from official trailers, screenshots,
                  and Rockstar descriptions.
                </p>
              </div>
            </div>
            {meta && (
              <Link
                to={meta.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-miami-300 hover:text-miami-200"
              >
                <ArrowLeft className="h-4 w-4" />
                All {meta.pluralName}
              </Link>
            )}
          </aside>
        </div>

        <ExploreMore slug={entry.slug} category={entry.category} />
      </Section>
    </>
  );
}

function ExploreMore({ slug, category }: { slug: string; category: string }) {
  const [others, setOthers] = useState<DbEntry[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetchPublishedByCategory(category, 4).then((rows) => {
      if (!cancelled) setOthers(rows.filter((r) => r.slug !== slug).slice(0, 3));
    });
    return () => {
      cancelled = true;
    };
  }, [slug, category]);

  if (others.length === 0) return null;
  return (
    <div className="mt-12">
      <h2 className="text-xl font-bold text-white">Keep exploring</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((o) => (
          <EntryCard key={o.slug} entry={o} />
        ))}
      </div>
    </div>
  );
}
