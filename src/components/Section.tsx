import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface Props {
  title: string;
  intro: string;
  exploreHref: string;
  exploreLabel: string;
  children: React.ReactNode;
  id?: string;
}

export function SectionHeader({
  title,
  intro,
  exploreHref,
  exploreLabel,
  id,
}: Omit<Props, 'children'>) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
        {title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-sand-300">{intro}</p>
      <Link
        to={exploreHref}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-miami-300 hover:text-miami-200 transition-colors"
      >
        {exploreLabel}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

export function Section({ children, id, className = '' }: { children: React.ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-20 py-14 sm:py-16 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-10 text-center">
      <p className="text-sm text-sand-400">{message}</p>
    </div>
  );
}
