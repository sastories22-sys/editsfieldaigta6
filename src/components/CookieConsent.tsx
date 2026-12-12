import { useEffect, useState } from 'react';
import { Cookie, X } from 'lucide-react';

export const COOKIE_CONSENT_KEY = 'editfieldai-cookie-consent';
export const COOKIE_CONSENT_EVENT = 'editfieldai-cookie-consent-change';

type CookieChoice = 'accepted' | 'declined';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem(COOKIE_CONSENT_KEY) === null);
  }, []);

  function choose(choice: CookieChoice) {
    localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-2xl border border-white/15 bg-ink-900/95 p-5 shadow-2xl shadow-black/40 backdrop-blur"
      role="dialog"
      aria-label="Cookie preferences"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-miami-400/15 text-miami-300">
          <Cookie className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-base font-semibold text-white">Choose your cookie preference</h2>
            <button
              type="button"
              onClick={() => choose('declined')}
              className="rounded-md p-1 text-sand-400 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Decline optional cookies"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-sand-300">
            EditSFieldAI uses essential browser storage to remember this choice. Accept optional
            media cookies to load embedded YouTube videos directly on the page, or decline them.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => choose('accepted')}
              className="rounded-full bg-miami-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-miami-400"
            >
              Accept optional cookies
            </button>
            <button
              type="button"
              onClick={() => choose('declined')}
              className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-sand-200 transition-colors hover:border-white/40 hover:text-white"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
