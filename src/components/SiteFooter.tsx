import { Link } from 'react-router-dom';
import { Database } from 'lucide-react';
import { LEGAL_NAV_LINKS, SEARCH_NAV_LINK, SITE_NAV_LINKS } from '@/lib/navigation';

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const footerLinks = [...SITE_NAV_LINKS, SEARCH_NAV_LINK];

  return (
    <footer className="border-t border-white/10 bg-ink-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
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
              An independent GTA VI knowledge base. Every entry separates confirmed Rockstar
              information from community expectation, and is published only after a ten-point
              editorial quality review.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <nav aria-label="Footer navigation">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-sand-400">
                Site Navigation
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-sand-300 transition-colors hover:text-miami-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Legal navigation">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-sand-400">
                Legal
              </h2>
              <ul className="mt-4 space-y-2.5">
                {LEGAL_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-sand-300 transition-colors hover:text-miami-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-sand-400">
            &copy; {year} EditSFieldAI. An independent fan project, not affiliated with or endorsed
            by Rockstar Games or Take-Two Interactive.
          </p>
          <Link to="/legal" className="text-xs text-sand-500 transition-colors hover:text-sand-300">
            Legal information
          </Link>
        </div>
      </div>
    </footer>
  );
}
