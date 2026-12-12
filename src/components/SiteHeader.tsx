import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, X, Database } from 'lucide-react';
import { LEGAL_NAV_LINKS, SEARCH_NAV_LINK, SITE_NAV_LINKS } from '@/lib/navigation';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-950/90 backdrop-blur supports-[backdrop-filter]:bg-ink-950/75">
      <div className="border-b border-white/10 bg-ink-900/80">
        <nav
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-x-4 gap-y-1 px-4 py-2 sm:px-6 lg:px-8"
          aria-label="Legal navigation"
        >
          {LEGAL_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-xs font-medium text-sand-400 transition-colors hover:text-miami-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="EditSFieldAI home">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-miami-400 to-flamingo-500 shadow-lg shadow-miami-500/30">
              <Database className="h-5 w-5 text-ink-950" strokeWidth={2.4} />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              EditSField<span className="text-miami-400">AI</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {SITE_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-sand-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to={SEARCH_NAV_LINK.href}
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-sand-300 transition-colors hover:border-miami-400/60 hover:text-white sm:flex"
            >
              <Search className="h-4 w-4" />
              {SEARCH_NAV_LINK.label}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-sand-200 hover:bg-white/10 lg:hidden"
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink-950 px-4 pb-4 pt-2 lg:hidden">
          <nav className="grid grid-cols-2 gap-1" aria-label="Mobile navigation">
            {SITE_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-sand-200 hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            to={SEARCH_NAV_LINK.href}
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-sand-200"
          >
            <Search className="h-4 w-4" />
            {SEARCH_NAV_LINK.label}
          </Link>
        </div>
      )}
    </header>
  );
}
