import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Database } from 'lucide-react';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { href: '/category/characters', label: 'Characters' },
    { href: '/category/missions', label: 'Missions' },
    { href: '/category/vehicles', label: 'Vehicles' },
    { href: '/category/locations', label: 'Map' },
    { href: '/category/guides', label: 'Guides' },
    { href: '/category/cheats', label: 'Cheats' },
    { href: '/category/streamers', label: 'Streamers' },
    { href: '/category/articles', label: 'Articles' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-950/90 backdrop-blur supports-[backdrop-filter]:bg-ink-950/75">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="EditSFieldAI home">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-miami-400 to-flamingo-500 shadow-lg shadow-miami-500/30">
              <Database className="h-5 w-5 text-ink-950" strokeWidth={2.4} />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              EditSField<span className="text-miami-400">AI</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-sand-200 hover:text-white hover:bg-white/10 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/search"
              className="hidden sm:flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-sand-300 hover:border-miami-400/60 hover:text-white transition-colors"
            >
              <Search className="h-4 w-4" />
              Search the database
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-sand-200 hover:bg-white/10"
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-ink-950 px-4 pb-4 pt-2">
          <div className="grid grid-cols-2 gap-1">
            {navLinks.map((l) => (
              <button
                key={l.href}
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate(l.href);
                }}
                className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-sand-200 hover:bg-white/10 hover:text-white"
              >
                {l.label}
              </button>
            ))}
          </div>
          <Link
            to="/search"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-sand-200"
          >
            <Search className="h-4 w-4" />
            Search the database
          </Link>
        </div>
      )}
    </header>
  );
}
