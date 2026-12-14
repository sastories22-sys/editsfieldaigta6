import LegalPageLayout, { LegalList, LegalSection } from '@/components/LegalPageLayout';

export default function DisclaimerPage() {
  const description =
    'Read the independent-project notice, information limitations, source approach, trademark notice, and third-party disclosures for EditSFieldAI.';

  return (
    <LegalPageLayout title="Disclaimer" description={description} path="/disclaimer">
      <LegalSection title="Independent website">
        <p>
          EditSFieldAI is an independent fan-created informational website about Grand Theft Auto VI.
          It is not affiliated with, authorized by, endorsed by, sponsored by, or officially connected
          to Rockstar Games, Take-Two Interactive, or their subsidiaries and affiliates.
        </p>
        <p>
          Grand Theft Auto, GTA, Rockstar Games, Take-Two Interactive, character names, locations,
          logos, and related marks belong to their respective owners. They are used on this Site to
          identify and discuss the subject matter and do not imply an official relationship.
        </p>
      </LegalSection>

      <LegalSection title="Informational purpose">
        <p>
          The Site provides independent guides, database entries, explanations, comparisons, and
          commentary for general informational and entertainment purposes. It is not an official
          game manual, publisher service, or customer-support channel.
        </p>
      </LegalSection>

      <LegalSection title="Accuracy and changing information">
        <p>
          We make reasonable efforts to review information before publication and to update pages
          when reliable new information becomes available. However, game information can change,
          and a page may be incomplete, outdated, or contain an error.
        </p>
        <LegalList>
          <li>Official announcements and released-game details may change over time.</li>
          <li>Community reports and third-party coverage may be incomplete or incorrect.</li>
          <li>Gameplay behavior, unlock requirements, and controls may vary by version or update.</li>
          <li>Analysis and interpretation are not the same as an official confirmation.</li>
        </LegalList>
        <p>
          Where possible, we distinguish official information from analysis, reporting, and
          community findings. Readers should check the relevant official source for time-sensitive
          information.
        </p>
      </LegalSection>

      <LegalSection title="No official support or professional advice">
        <p>
          EditSFieldAI does not provide Rockstar account support, purchase assistance, refunds,
          console support, or official technical assistance. We also do not provide legal, medical,
          financial, or other professional advice.
        </p>
        <p>
          For official game information or publisher support, use the relevant Rockstar Games
          website or the support service for your gaming platform.
        </p>
      </LegalSection>

      <LegalSection title="Copyright, images, and trademarks">
        <p>
          Third-party images, videos, trademarks, logos, and other materials remain the property of
          their respective rights holders. Their appearance on this Site does not mean that
          EditSFieldAI owns or has been endorsed by the rights holder. We aim to identify sources
          where appropriate and review rights concerns reported to us.
        </p>
        <p>
          If you believe material on this Site infringes your rights, email
          support@editsfieldai.online with the page address and a description of the concern so it
          can be reviewed.
        </p>
      </LegalSection>

      <LegalSection title="External links and advertising">
        <p>
          This Site may link to official publisher pages, community-maintained resources, news
          publishers, and other third-party services. We do not control their content, availability,
          accuracy, or privacy practices.
        </p>
        <p>
          The Site may display third-party advertising, including Google AdSense, if advertising is
          enabled. The presence of an advertisement does not mean that EditSFieldAI endorses the
          advertised product or service.
        </p>
      </LegalSection>

      <LegalSection title="Corrections and contact">
        <p>
          We welcome reports about inaccurate, outdated, or unclear information. Please include the
          page URL and, where possible, a reliable source supporting the suggested correction.
          Contact support@editsfieldai.online or use the <a className="text-miami-300 underline hover:text-white" href="/contact">Contact Us page</a>.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
