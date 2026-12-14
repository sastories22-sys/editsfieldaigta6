import LegalPageLayout, { LegalList, LegalSection } from '@/components/LegalPageLayout';

export default function PrivacyPolicyPage() {
  const description =
    'Read how EditSFieldAI handles contact messages, technical information, browser storage, embedded videos, hosting services, and advertising technologies.';

  return (
    <LegalPageLayout title="Privacy Policy" description={description} path="/privacy-policy">
      <LegalSection title="About this policy">
        <p>
          This Privacy Policy explains how EditSFieldAI ("we", "us", or "our") handles information
          when you visit editsfieldai.online (the "Site"). EditSFieldAI is an independent
          informational website about Grand Theft Auto VI. This policy applies to information
          connected with your use of this Site; it does not govern websites or services operated by
          other organizations.
        </p>
        <p>
          If you follow an external link or use a third-party service, that provider's own privacy
          policy applies to its services and the information it collects.
        </p>
      </LegalSection>

      <LegalSection title="Information you choose to provide">
        <p>
          You can browse the public pages without creating an account or registering. If you choose
          to contact us, your email application may open with a message addressed to
          support@editsfieldai.online. If you send that message, we receive the information you
          include, which may contain your name, email address, subject, and message.
        </p>
        <p>
          We use messages to answer questions, review correction reports, respond to privacy
          requests, and address relevant website issues. Please do not include passwords, payment
          details, or other sensitive information in a general support message.
        </p>
      </LegalSection>

      <LegalSection title="Information processed when you visit">
        <p>
          Our website hosting, database, security, and infrastructure providers may process technical
          information needed to deliver and protect the Site. Depending on the service, this may
          include an IP address, browser and device details, operating system, requested pages,
          referring page, and the date and time of a request.
        </p>
        <p>
          The Site uses Vercel for hosting and Supabase for database services. Those providers may
          process technical information as necessary to operate, secure, and maintain their services,
          subject to their own privacy terms.
        </p>
      </LegalSection>

      <LegalSection title="Cookies and browser storage">
        <p>
          The Site stores your optional-media preference in your browser so it can remember whether
          you accepted or declined optional embedded media. This preference is stored locally in your
          browser under the key used by the Site's cookie preference feature.
        </p>
        <p>
          You can clear or restrict browser storage through your browser settings. Doing so may cause
          the preference notice to appear again. Our current preference control relates to optional
          embedded media; it should not be interpreted as a setting that disables every cookie or
          technology used by third-party services.
        </p>
      </LegalSection>

      <LegalSection title="Embedded videos and third-party content">
        <p>
          Some pages may offer embedded YouTube videos. The Site is designed to load optional
          embedded media after a visitor accepts the optional-media preference. When YouTube content
          is loaded or used, YouTube and its service providers may process technical information or
          use cookies and similar technologies under their own policies.
        </p>
        <p>
          We may also link to Rockstar Games, Fandom, news publishers, and other websites. We do not
          control the information practices of those external services.
        </p>
      </LegalSection>

      <LegalSection title="Advertising and Google AdSense">
        <p>
          If Google AdSense or another advertising service is enabled on the Site, Google and other
          third-party vendors may use cookies, web beacons, IP addresses, or similar identifiers to
          serve, measure, and personalize advertisements. Third-party vendors may place and read
          cookies in a visitor's browser, or use web beacons or IP addresses, as a result of ad
          serving on this Site.
        </p>
        <p>
          Google's use of advertising cookies may enable Google and its partners to show ads based on
          a visitor's visits to this Site or other websites. Learn more about how Google uses data
          when you use partner websites at{' '}
          <a className="text-miami-300 underline hover:text-white" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use its services</a>.
        </p>
        <p>
          You can manage personalized advertising through{' '}
          <a className="text-miami-300 underline hover:text-white" href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
          You can also learn about industry opt-out choices at{' '}
          <a className="text-miami-300 underline hover:text-white" href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a>.
          If other advertising vendors are used, their identities and relevant privacy or opt-out
          information should be added to this policy.
        </p>
      </LegalSection>

      <LegalSection title="How information is used">
        <LegalList>
          <li>To deliver, operate, maintain, and secure the Site.</li>
          <li>To respond to messages, questions, and correction requests.</li>
          <li>To investigate technical errors, abuse, or unauthorized activity.</li>
          <li>To remember the optional embedded-media preference selected in your browser.</li>
          <li>To support advertising services if and when they are enabled.</li>
          <li>To comply with applicable legal obligations.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Data retention and security">
        <p>
          We keep messages and related information for as long as reasonably necessary to respond
          to the request, maintain records, protect the Site, or meet legal obligations. We use
          reasonable safeguards, but no method of transmission or electronic storage can be
          guaranteed to be completely secure.
        </p>
      </LegalSection>

      <LegalSection title="Children's privacy">
        <p>
          The Site is intended for a general audience and is not specifically directed at children
          under 13. We do not knowingly ask children under 13 to provide personal information. If
          you believe a child has sent personal information to us, contact us so we can review the
          request.
        </p>
      </LegalSection>

      <LegalSection title="Your privacy choices and rights">
        <p>
          Depending on your location and applicable law, you may have rights to request access to,
          correction of, or deletion of personal information. You can also manage browser storage
          through your browser settings and advertising personalization through Google's Ads
          Settings.
        </p>
        <p>
          To make a privacy request, email support@editsfieldai.online. We may ask for information
          reasonably necessary to identify the relevant message or verify the request.
        </p>
      </LegalSection>

      <LegalSection title="International visitors">
        <p>
          The Site may be visited from different countries. Information processed by our hosting,
          database, security, or third-party service providers may be handled in countries other
          than your own, where data-protection rules may differ.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          We may update this Privacy Policy when the Site, its services, or applicable requirements
          change. The effective date at the top of this page indicates when the current version was
          published.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
