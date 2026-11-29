import { Link } from 'react-router-dom';
import { Section } from '@/components/Section';
import { useSeo } from '@/App';

export default function NotFoundPage() {
  useSeo(
    'Page Not Found | EditSFieldAI',
    'The page you were looking for does not exist in the EditSFieldAI GTA VI knowledge base. Search the database or return to the homepage.',
    '/404',
  );
  return (
    <Section>
      <h1 className="text-3xl font-bold text-white">Page not found</h1>
      <p className="mt-3 max-w-xl text-sand-300">
        That page is not part of the database. Try the homepage, search, or one of the
        category sections in the navigation above.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          to="/"
          className="rounded-full bg-miami-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-miami-400 transition-colors"
        >
          Go to the homepage
        </Link>
        <Link
          to="/search"
          className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:border-miami-400/60 transition-colors"
        >
          Search the database
        </Link>
      </div>
    </Section>
  );
}
