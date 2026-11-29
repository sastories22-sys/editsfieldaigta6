import { Link } from 'react-router-dom';
import { Database } from 'lucide-react';
import { CATEGORIES } from '@/lib/categories';

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-ink-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2.6fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-miami-400 to-flamingo-500">
                <Database className="h-5 w-5 text-ink-950" strokeWidth={2.4} />
              </span>
              <span className="text-lg font-bold text-white">
                EditSField<span className="text-miami-400">AI</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand-300">
              An independent GTA VI knowledge base. Every entry separates confirmed
              Rockstar information from community expectation, and is published only
              after a ten-point editorial quality review.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-sand-400">
              Database Sections
            </h2>
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.key}>
                  <Link
                    to={c.href}
                    className="text-sm text-sand-300 hover:text-miami-300 transition-colors"
                  >
                    {c.pluralName}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/search" className="text-sm text-sand-300 hover:text-miami-300 transition-colors">
                  Search
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-sand-400">
            &copy; {year} EditSFieldAI. An independent fan project, not affiliated with
            or endorsed by Rockstar Games or Take-Two Interactive.
          </p>
          <Link to="/admin" className="text-xs text-sand-500 hover:text-sand-300 transition-colors">
            Editor login
          </Link>
        </div>
      </div>
    </footer>
  );
}
