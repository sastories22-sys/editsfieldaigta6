import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { DbEntry } from '@/lib/supabase';

interface EntryCardProps {
  entry: DbEntry;
  fieldsTo?: string[];
  linkLabel?: string;
}

function FieldValue({ v }: { v: unknown }) {
  if (typeof v !== 'string' && typeof v !== 'number') return null;
  return <span>{v}</span>;
}

export default function EntryCard({ entry, fieldsTo, linkLabel = 'View Full Profile' }: EntryCardProps) {
  const fieldEntries = fieldsTo
    ? fieldsTo.filter((f) => entry.fields[f] !== undefined)
    : Object.entries(entry.fields)
        .filter(([, v]) => typeof v === 'string' || typeof v === 'number')
        .slice(0, 3)
        .map(([k]) => k);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900/70 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-miami-400/50 hover:shadow-xl hover:shadow-miami-950/40">
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-miami-950 via-ink-900 to-flamingo-950">
        {entry.image_url ? (
          <img
            src={entry.image_url}
            alt={entry.image_alt || entry.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="px-4 text-center text-sm font-semibold uppercase tracking-widest text-miami-300/70">
              {entry.category}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug text-white">
          <Link to={`/entry/${entry.slug}`} className="hover:text-miami-300 transition-colors">
            {entry.title}
          </Link>
        </h3>
        {entry.excerpt && (
          <p className="mt-2 text-sm leading-relaxed text-sand-300 line-clamp-3">{entry.excerpt}</p>
        )}
        {fieldEntries.length > 0 && (
          <dl className="mt-3 flex flex-wrap gap-1.5">
            {fieldEntries.map((f) => (
              <div
                key={f}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-sand-300"
              >
                <dt className="inline text-sand-500">{f.replace(/_/g, ' ')}: </dt>
                <dd className="inline"><FieldValue v={entry.fields[f]} /></dd>
              </div>
            ))}
          </dl>
        )}
        <Link
          to={`/entry/${entry.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-miami-300 group-hover:text-miami-200 transition-colors"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function RelatedLinkList({ entries }: { entries: DbEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {entries.map((e) => (
        <li key={e.slug}>
          <Link
            to={`/entry/${e.slug}`}
            className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-sand-200 hover:border-miami-400/50 hover:text-white transition-colors"
          >
            <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-miami-400" />
            <span>
              <span className="font-medium">{e.title}</span>
              <span className="block text-xs text-sand-500 capitalize">{e.category}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
