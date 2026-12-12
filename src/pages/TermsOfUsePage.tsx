import LegalPageLayout, { LegalList, LegalSection } from '@/components/LegalPageLayout';

export default function TermsOfUsePage() {
  const description =
    'Read the terms that apply when you browse and use EditSFieldAI, an independent GTA VI guide covering characters, missions, maps, vehicles, and more.';

  return (
    <LegalPageLayout title="Terms of Use" description={description} path="/terms-of-use">
      <LegalSection title="Welcome to EditSFieldAI">
        <p>
          These Terms of Use apply to editsfieldai.online, an independent informational guide to Grand
          Theft Auto VI. By accessing or using the site, you agree to these terms. If you do not agree
          with them, please stop using the site.
        </p>
        <p>
          EditSFieldAI is not affiliated with, authorized by, endorsed by, sponsored by, or connected
          to Rockstar Games, Take-Two Interactive, or any other game publisher. All references to
          games, characters, locations, vehicles, trademarks, and brands belong to their respective
          owners and are used for identification and discussion.
        </p>
      </LegalSection>

      <LegalSection title="Informational content only">
        <p>
          The site provides fan-made research, explanations, comparisons, guides, and commentary for
          general information. Content may be incomplete, regional, changed by a game update, or wrong.
          Official announcements and the game itself should always be treated as the final source for
          release information, features, prices, platform support, and in-game behavior.
        </p>
        <p>
          The presence of a page does not guarantee that a feature, mission, character detail, cheat,
          or vehicle will remain available or work in every version of the game.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>You may use the site for your own personal, non-commercial, informational purposes. You agree not to:</p>
        <LegalList>
          <li>Use the site in a way that violates applicable law or regulation.</li>
          <li>Copy, scrape, republish, or redistribute substantial original site content without permission.</li>
          <li>Attempt to gain unauthorized access to the site, its systems, or connected services.</li>
          <li>Introduce malware, overload the site, or interfere with its normal operation.</li>
          <li>Use the site to suggest that EditSFieldAI is an official Rockstar or Take-Two property.</li>
          <li>Use automated tools in a way that harms availability, security, or the experience of other visitors.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="Intellectual property and trademarks">
        <p>
          The original writing, layout, design, compilation, and presentation of EditSFieldAI are
          protected by applicable intellectual-property laws. You may quote brief portions for lawful
          commentary or linking, but substantial reproduction requires permission from the site
          operator.
        </p>
        <p>
          Rockstar Games, Grand Theft Auto, GTA, Take-Two Interactive, and other names, logos, and
          marks referenced on the site belong to their respective owners. Their appearance does not
          create an endorsement, partnership, or license for EditSFieldAI.
        </p>
      </LegalSection>

      <LegalSection title="Third-party links, videos, and services">
        <p>
          Pages may link to external sources or display embedded videos from third-party platforms.
          Those services are outside our control. We are not responsible for their availability,
          content, advertising, security, privacy practices, or terms.
        </p>
        <p>
          Any interaction, purchase, download, account, or other transaction you complete with a
          third party is between you and that provider. Review the provider’s own terms before using
          its service.
        </p>
      </LegalSection>

      <LegalSection title="No warranties">
        <p>
          The site and its information are provided on an “as is” and “as available” basis. To the
          fullest extent permitted by law, EditSFieldAI makes no warranty that the site or its content
          will be accurate, complete, current, uninterrupted, secure, or free from harmful components.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of liability">
        <p>
          To the fullest extent permitted by law, EditSFieldAI and its operator will not be liable for
          direct, indirect, incidental, consequential, or other losses arising from your use of, or
          inability to use, the site or its information. Your sole remedy for dissatisfaction with the
          site is to stop using it.
        </p>
      </LegalSection>

      <LegalSection title="Changes to the site and these terms">
        <p>
          We may change, suspend, or discontinue any part of the site without notice. We may also
          revise these Terms of Use when the site or its requirements change. The effective date at the
          top of this page identifies the latest version. Continued use after an update means you
          accept the revised terms.
        </p>
      </LegalSection>

      <LegalSection title="Applicable law">
        <p>
          These terms are interpreted under the laws that apply to the site operator and the visitor,
          subject to any mandatory consumer-protection or other rights that cannot be waived under
          local law. If a court finds one part of these terms unenforceable, the remaining parts will
          continue to apply to the extent permitted by law.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
