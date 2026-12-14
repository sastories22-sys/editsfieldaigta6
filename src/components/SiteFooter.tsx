import { Link } from 'react-router-dom';
import { Database, ExternalLink } from 'lucide-react';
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
              An independent GTA VI knowledge base covering characters, missions, locations,
              vehicles, and gameplay information. We aim to distinguish publisher-confirmed
              details from analysis and community reporting.
            </p>
            <p className="mt-4 text-sm text-sand-300">
              Contact: <a href="mailto:support@editsfieldai.online" className="text-miami-300 hover:text-white">support@editsfieldai.online</a>
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <nav aria-label="Footer navigation">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-sand-400">
                Explore
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-sm text-sand-300 transition-colors hover:text-miami-300">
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
                    <Link to={link.href} className="text-sm text-sand-300 transition-colors hover:text-miami-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="External reference links">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-sand-400">
                References
              </h2>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-sand-300 hover:text-miami-300">
                    Rockstar Games GTA VI <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href="https://gta.fandom.com/wiki/Main_Page" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-sand-300 hover:text-miami-300">
                    GTA Wiki on Fandom <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-sand-500">
                GTA Wiki is a community-maintained resource, not an official Rockstar website.
              </p>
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
