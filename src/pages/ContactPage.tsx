import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ExternalLink } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { WebPageJsonLd } from '@/components/JsonLd';
import { Section } from '@/components/Section';
import { useSeo } from '@/App';

const CONTACT_EMAIL = 'support@editsfieldai.online';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Correction or outdated information');
  const [message, setMessage] = useState('');
  const description =
    'Contact EditSFieldAI about corrections, outdated GTA VI information, broken links, privacy requests, or general questions.';
  useSeo('Contact Us | EditSFieldAI', description, '/contact');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [
      'Name: ' + name,
      'Reply email: ' + email,
      '',
      message,
    ].join('\n');
    const mailto = 'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    window.location.href = mailto;
  }

  return (
    <>
      <WebPageJsonLd title="Contact Us" description={description} path="/contact" />
      <Section>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-miami-300">Get in touch</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Contact Us</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-300">
              Spotted an outdated detail, an incorrect entry, or a broken link in our Grand Theft Auto VI
              database? Have a question about the website? Send us a message. We welcome specific
              feedback that helps us review and improve our pages.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-ink-900/60 p-6">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-sand-200">Your name</label>
                <input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={100}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-sand-500 focus:border-miami-400 focus:outline-none"
                  placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-sand-200">Email address</label>
                <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={254}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-sand-500 focus:border-miami-400 focus:outline-none"
                  placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-sand-200">Subject</label>
                <select id="contact-subject" value={subject} onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-ink-950 px-4 py-3 text-sm text-white focus:border-miami-400 focus:outline-none">
                  <option>Correction or outdated information</option>
                  <option>Question about the website</option>
                  <option>Broken link or technical issue</option>
                  <option>Privacy request</option>
                  <option>Copyright or content concern</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-sand-200">Message</label>
                <textarea id="contact-message" value={message} onChange={(e) => setMessage(e.target.value)} required minLength={10} maxLength={5000} rows={6}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-sand-500 focus:border-miami-400 focus:outline-none"
                  placeholder="Tell us which page you are referring to and how we can help." />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-miami-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-miami-400">
                <Mail className="h-4 w-4" /> Send message
              </button>
              <p className="text-xs leading-relaxed text-sand-400">
                Submitting this form opens your default email application with your message prepared.
                Nothing is sent or stored by this form itself until you send the email.
              </p>
            </form>
          </div>
          <aside className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-6">
              <h2 className="text-lg font-semibold text-white">Other ways to reach us</h2>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-sand-400">Email</p>
              <a href="mailto:support@editsfieldai.online" className="mt-2 inline-block text-sm font-medium text-miami-300 hover:text-white">
                support@editsfieldai.online
              </a>
              <p className="mt-5 text-sm leading-relaxed text-sand-300">
                For correction reports, include the page address and a reliable source when possible.
                For privacy or copyright requests, describe the page and the specific information
                concerned.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-6">
              <h2 className="text-lg font-semibold text-white">Independent website notice</h2>
              <p className="mt-3 text-sm leading-relaxed text-sand-300">
                EditSFieldAI is an independent fan-created GTA VI information resource. It is not
                affiliated with or endorsed by Rockstar Games or Take-Two Interactive. We cannot
                provide official game, account, purchase, or refund support.
              </p>
              <a href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm text-miami-300 hover:text-white">
                Official Rockstar Games GTA VI website <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="rounded-2xl border border-white/10 bg-ink-900/60 p-6">
              <h2 className="text-lg font-semibold text-white">Community reference</h2>
              <p className="mt-3 text-sm leading-relaxed text-sand-300">
                The GTA Wiki is a community-maintained reference and is not an official Rockstar Games resource.
              </p>
              <a href="https://gta.fandom.com/wiki/Main_Page" target="_blank" rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-sm text-miami-300 hover:text-white">
                Visit GTA Wiki on Fandom <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="text-sm text-sand-400">
              You can also read our <Link to="/privacy-policy" className="text-miami-300 underline">Privacy Policy</Link>, <Link to="/terms-of-use" className="text-miami-300 underline">Terms of Use</Link>, and <Link to="/disclaimer" className="text-miami-300 underline">Disclaimer</Link>.
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}
