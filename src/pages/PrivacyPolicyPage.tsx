import LegalPageLayout, { LegalList, LegalSection } from '@/components/LegalPageLayout';

export default function PrivacyPolicyPage() {
  const description =
    'Learn what information EditSFieldAI may receive, how it is used, and the choices visitors have when using this independent GTA VI guide.';

  return (
    <LegalPageLayout title="Privacy Policy" description={description} path="/privacy-policy">
      <LegalSection title="About this policy">
        <p>
          This Privacy Policy explains how EditSFieldAI, an independent informational website about
          Grand Theft Auto VI, handles information connected with visitors to the site. It applies to
          the public pages available at editsfieldai.online and not to websites, apps, platforms, or
          services operated by other companies.
        </p>
        <p>
          By using the site, you acknowledge the practices described here. If you follow an external
          link or use an embedded third-party service, that provider’s privacy policy applies after
          you leave or interact with our pages.
        </p>
      </LegalSection>

      <LegalSection title="Information you choose to provide">
        <p>
          The public site does not require an account, registration, or login to read its content.
          If you contact the site operator directly, we may receive the information included in your
          message, such as your name, email address, and the details of your question or correction.
        </p>
        <p>
          We use that information to respond, review a reported error, or protect the site. We do
          not use messages submitted by visitors to build a public profile or sell personal data.
        </p>
      </LegalSection>

      <LegalSection title="Information collected automatically">
        <p>
          Hosting providers, database services, security systems, and browsers may process limited
          technical information when a page is requested. Depending on the service, this can include
          an IP address, approximate location, browser and device type, operating system, referring
          page, requested page, and the date and time of the request.
        </p>
        <p>
          This technical information helps deliver pages, prevent abuse, troubleshoot errors, and
          understand basic service reliability. EditSFieldAI does not use this information to identify
          individual readers by name.
        </p>
      </LegalSection>

      <LegalSection title="Cookies, storage, and embedded content">
        <p>
          The public site is designed to be readable without creating an account. Your browser may
          still store ordinary technical data or temporary preferences. You can manage cookies and
          site storage through your browser settings, although blocking them may affect some website
          features.
        </p>
        <p>
          Some pages may include YouTube video players or links to other services. Those providers
          may process information when their content loads or when you interact with it. EditSFieldAI
          does not control the cookies, tracking, or privacy practices of those third parties.
        </p>
      </LegalSection>

      <LegalSection title="How information is used">
        <LegalList>
          <li>To operate, maintain, and secure the website.</li>
          <li>To respond to messages and investigate reported corrections.</li>
          <li>To understand technical problems and improve page usability.</li>
          <li>To detect, prevent, or investigate abuse and unauthorized activity.</li>
          <li>To comply with legal obligations when a valid request requires it.</li>
        </LegalList>
        <p>
          EditSFieldAI does not sell personal information. The site does not currently require a
          public user account, and no public comment or upload profile is created from ordinary use.
        </p>
      </LegalSection>

      <LegalSection title="Third-party services and external links">
        <p>
          The site uses third-party infrastructure to host pages and deliver published content. It
          may also link to Rockstar Games, YouTube, news publishers, game platforms, and other sources
          used for research. These organizations operate independently and may collect information
          under their own policies.
        </p>
        <p>
          An external link is provided for convenience or source context. It does not mean that
          EditSFieldAI controls, guarantees, or endorses the linked service.
        </p>
      </LegalSection>

      <LegalSection title="Retention and security">
        <p>
          We retain information only for as long as it is reasonably needed for the purpose for which
          it was received, to resolve a request, protect the site, or meet a legal obligation. We use
          reasonable safeguards, but no online transmission or storage system can be guaranteed to be
          completely secure.
        </p>
      </LegalSection>

      <LegalSection title="Children’s privacy">
        <p>
          EditSFieldAI is intended for a general audience and is not directed at children under 13.
          We do not knowingly request personal information from children under 13. If you believe a
          child has sent personal information to the site operator, please contact the operator so the
          information can be reviewed and removed where appropriate.
        </p>
      </LegalSection>

      <LegalSection title="Your privacy choices and rights">
        <p>
          Depending on where you live, privacy laws may give you rights to request access, correction,
          deletion, or information about how personal data is handled. Because the site collects very
          little information directly, our records may be limited.
        </p>
        <p>
          To make a privacy request, contact the site operator through the contact method provided
          with the website. We may need enough information to verify and respond to the request, and
          applicable law may limit what can be disclosed or deleted.
        </p>
      </LegalSection>

      <LegalSection title="International visitors and policy changes">
        <p>
          If you visit from outside the United States, information processed by hosting, security, or
          embedded-service providers may be handled in countries with different data-protection rules.
        </p>
        <p>
          We may update this policy when the site, its services, or applicable requirements change.
          The effective date at the top of this page shows when the current version took effect.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
