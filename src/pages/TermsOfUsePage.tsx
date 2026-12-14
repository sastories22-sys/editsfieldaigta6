import LegalPageLayout, { LegalList, LegalSection } from '@/components/LegalPageLayout';

export default function TermsOfUsePage() {
  const description =
    'The terms that apply when you browse EditSFieldAI, an independent Grand Theft Auto VI information and fan-reference website.';

  return (
    <LegalPageLayout title="Terms of Use" description={description} path="/terms-of-use">
      <LegalSection title="About EditSFieldAI">
        <p>
          These Terms of Use apply to editsfieldai.online (the "Site"), an independent informational
          website about Grand Theft Auto VI. By accessing or using the Site, you agree to these
          terms. If you do not agree, please stop using the Site.
        </p>
        <p>
          EditSFieldAI is not affiliated with, authorized by, endorsed by, sponsored by, or officially
          connected to Rockstar Games, Take-Two Interactive, or their subsidiaries and affiliates.
          All third-party names, trademarks, logos, and game-related marks belong to their respective
          owners and are used for identification, reference, and discussion.
        </p>
      </LegalSection>

      <LegalSection title="Informational content">
        <p>
          The Site publishes independent articles, database entries, guides, explanations, and
          commentary about Grand Theft Auto VI. Content is provided for general informational and
          entertainment purposes. Game features, missions, characters, locations, vehicles, prices,
          platform details, and other information may change or become outdated.
        </p>
        <p>
          We make reasonable efforts to review information, but we do not guarantee that every page
          is complete, accurate, current, or suitable for a particular purpose. Official publisher
          information and the game itself should be checked for current details.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>You may use the Site for lawful personal and informational purposes. You agree not to:</p>
        <LegalList>
          <li>Use the Site in a way that violates applicable laws or regulations.</li>
          <li>Attempt to gain unauthorized access to the Site, its administration area, servers, or connected services.</li>
          <li>Introduce malware, disrupt the Site, or interfere with its normal operation.</li>
          <li>Scrape, copy, republish, or redistribute substantial portions of original Site content without permission.</li>
          <li>Misrepresent EditSFieldAI as an official Rockstar Games or Take-Two Interactive website.</li>
          <li>Use automated tools in a way that harms the Site's security, availability, or other visitors.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Intellectual property and trademarks">
        <p>
          Original writing, layout, design, and the compilation of material created for EditSFieldAI
          are protected by applicable intellectual-property laws. You may link to public pages and
          refer to brief portions for lawful commentary, but substantial reproduction of original
          content requires permission from the relevant rights holder.
        </p>
        <p>
          Grand Theft Auto, GTA, Rockstar Games, Take-Two Interactive, and related names, logos,
          characters, and marks remain the property of their respective owners. Their appearance on
          this Site does not imply ownership, endorsement, partnership, or authorization.
        </p>
      </LegalSection>

      <LegalSection title="Third-party websites and services">
        <p>
          The Site may link to external websites, community resources, news publishers, and video
          platforms. These services operate independently. We do not control or guarantee their
          content, accuracy, availability, security, advertising, or privacy practices.
        </p>
        <p>
          Any interaction or transaction with a third-party provider is between you and that provider
          and is subject to its own terms and policies.
        </p>
      </LegalSection>

      <LegalSection title="Advertising">
        <p>
          The Site may display advertising from third-party providers, including Google AdSense, if
          advertising services are enabled. We do not control the content of third-party ads or
          endorse every product or service that may appear. Questions about an advertised product or
          service should be directed to the relevant advertiser.
        </p>
      </LegalSection>

      <LegalSection title="No warranties">
        <p>
          The Site and its content are provided on an "as is" and "as available" basis. To the
          fullest extent permitted by applicable law, we make no warranties that the Site or its
          content will be accurate, complete, current, uninterrupted, secure, or free from errors.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of liability">
        <p>
          To the fullest extent permitted by applicable law, EditSFieldAI and its operator will not
          be liable for losses or damages arising from your use of, or inability to use, the Site or
          reliance on information published here. Nothing in these Terms excludes liability where
          such exclusion is prohibited by law.
        </p>
      </LegalSection>

      <LegalSection title="Changes to the Site and these Terms">
        <p>
          We may update, modify, suspend, or discontinue parts of the Site when necessary. We may
          also revise these Terms to reflect changes to the Site or applicable requirements. The
          effective date at the top of this page identifies the current version.
        </p>
      </LegalSection>

      <LegalSection title="Applicable law">
        <p>
          These Terms are subject to applicable laws and any mandatory rights that cannot be waived
          under those laws. Where a provision is found unenforceable, the remaining provisions will
          continue to apply to the extent permitted by law.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about these Terms can be sent to support@editsfieldai.online or submitted
          through the <a className="text-miami-300 underline hover:text-white" href="/contact">Contact Us page</a>.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
