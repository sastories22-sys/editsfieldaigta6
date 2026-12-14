import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { WebPageJsonLd } from '@/components/JsonLd';
import { Section } from '@/components/Section';
import { useSeo } from '@/App';

interface LegalPageLayoutProps {
  title: string;
  description: string;
  path: string;
  children: ReactNode;
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-4 text-sm leading-7 text-sand-300">{children}</div>
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5">{children}</ul>;
}

export default function LegalPageLayout({
  title,
  description,
  path,
  children,
}: LegalPageLayoutProps) {
  useSeo(`${title} | EditSFieldAI`, description, path);

  return (
    <>
      <WebPageJsonLd title={title} description={description} path={path} />
      <Section>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Legal', href: '/legal' },
            { label: title },
          ]}
        />
        <article className="mt-6 max-w-4xl">
          <header className="border-b border-white/10 pb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-miami-300">EditSFieldAI</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-sand-300">{description}</p>
            <p className="mt-5 text-xs font-medium uppercase tracking-wider text-sand-500">
              Effective date: December 14, 2026
            </p>
          </header>
          <div className="mt-10 space-y-10">{children}</div>
          <section className="mt-12 border-t border-white/10 pt-8">
            <h2 className="text-lg font-semibold text-white">Further information</h2>
            <p className="mt-3 text-sm leading-7 text-sand-300">
              For official Grand Theft Auto VI announcements, game information, and publisher updates,
              visit the <a className="text-miami-300 underline hover:text-white" href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer">Rockstar Games GTA VI website</a>.
              For community-maintained reference material, visit the <a className="text-miami-300 underline hover:text-white" href="https://gta.fandom.com/wiki/Main_Page" target="_blank" rel="noopener noreferrer">GTA Wiki on Fandom</a>. GTA Wiki is a community resource and is not an official Rockstar Games website.
            </p>
            <p className="mt-4 text-sm text-sand-300">
              Questions about this page? Contact us at <a className="text-miami-300 underline hover:text-white" href="mailto:support@editsfieldai.online">support@editsfieldai.online</a> or use our <Link className="text-miami-300 underline hover:text-white" to="/contact">Contact Us page</Link>.
            </p>
          </section>
        </article>
      </Section>
    </>
  );
}
