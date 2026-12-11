import { Link } from 'react-router-dom';
import { ArrowRight, FileText, LockKeyhole, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { WebPageJsonLd } from '@/components/JsonLd';
import { Section } from '@/components/Section';
import { useSeo } from '@/App';

const legalPages = [
  {
    href: '/privacy-policy',
    title: 'Privacy Policy',
    description: 'How EditSFieldAI handles technical information, cookies, embeds, external links, and privacy requests.',
    icon: LockKeyhole,
  },
  {
    href: '/terms-of-use',
    title: 'Terms of Use',
    description: 'The rules for using this independent GTA VI guide, including content accuracy, intellectual property, and third-party links.',
    icon: FileText,
  },
  {
    href: '/disclaimer',
    title: 'Disclaimer',
    description: 'The site’s independent fan-project status, source policy, trademark notice, and information limitations.',
    icon: ShieldCheck,
  },
];

export default function LegalPage() {
  const description =
    'Read the EditSFieldAI Privacy Policy, Terms of Use, and Disclaimer for this independent Grand Theft Auto VI knowledge base.';
  useSeo('Legal Information | EditSFieldAI', description, '/legal');

  return (
    <>
      <WebPageJsonLd title="Legal Information" description={description} path="/legal" />
      <Section>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Legal' }]} />
        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-miami-300">Legal</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Legal Information
          </h1>
          <p className="mt-4 text-base leading-relaxed text-sand-300">
            These pages explain how EditSFieldAI operates as an independent GTA VI knowledge base.
            They cover privacy, site use, source limitations, third-party links, and the site’s
            relationship to Rockstar Games and other trademark owners.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {legalPages.map(({ href, title, description: cardDescription, icon: Icon }) => (
            <Link
              key={href}
              to={href}
              className="group rounded-2xl border border-white/10 bg-ink-900/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-miami-400/50 hover:shadow-xl hover:shadow-miami-950/30"
            >
              <Icon className="h-6 w-6 text-miami-400" />
              <h2 className="mt-5 text-lg font-semibold text-white group-hover:text-miami-300 transition-colors">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-sand-300">{cardDescription}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-miami-300">
                Read page
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 max-w-3xl rounded-2xl border border-miami-400/25 bg-miami-400/5 p-6">
          <p className="text-sm leading-relaxed text-sand-200">
            EditSFieldAI is an independent fan project. It is not affiliated with, endorsed by,
            sponsored by, or connected to Rockstar Games or Take-Two Interactive.
          </p>
        </div>
      </Section>
    </>
  );
}
