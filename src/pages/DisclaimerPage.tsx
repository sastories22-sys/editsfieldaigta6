import LegalPageLayout, { LegalList, LegalSection } from '@/components/LegalPageLayout';

export default function DisclaimerPage() {
  const description =
    'Understand EditSFieldAI’s independent fan-project status, source standards, trademark notice, and limits on GTA VI information.';

  return (
    <LegalPageLayout title="Disclaimer" description={description} path="/disclaimer">
      <LegalSection title="Independent fan project">
        <p>
          EditSFieldAI is an independent, fan-created knowledge base about Grand Theft Auto VI. It is
          not affiliated with, authorized by, endorsed by, sponsored by, or connected to Rockstar
          Games, Take-Two Interactive, or their subsidiaries and partners.
        </p>
        <p>
          Grand Theft Auto, GTA, Rockstar Games, Take-Two Interactive, character names, locations,
          logos, and other related marks belong to their respective owners. They are mentioned here to
          describe the subject of the site and do not imply an official relationship.
        </p>
      </LegalSection>

      <LegalSection title="How we present information">
        <p>
          We aim to distinguish official Rockstar information from analysis, community reporting, and
          expectation. A page may draw on trailers, screenshots, official descriptions, released-game
          testing, and reputable reporting. When a detail is uncertain or not officially confirmed, it
          should be read as analysis rather than a promise.
        </p>
        <LegalList>
          <li>Release dates and platform details can change.</li>
          <li>Mission, character, map, vehicle, and wildlife information may be incomplete.</li>
          <li>Cheat inputs, unlock conditions, and gameplay behavior may vary by version or update.</li>
          <li>Prices, availability, performance, and online features may differ by region or platform.</li>
          <li>Community reports and third-party sources may contain errors or later corrections.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="No official advice or guarantee">
        <p>
          The site is for general reference and entertainment. It does not provide official Rockstar
          support, technical support for your console or account, legal advice, financial advice, or a
          guarantee that a guide will produce a particular result in the game.
        </p>
        <p>
          Check Rockstar’s official channels, your platform provider, and the game itself for current
          information before making a purchase, changing an account, or relying on a time-sensitive
          detail.
        </p>
      </LegalSection>

      <LegalSection title="External sources and embedded media">
        <p>
          EditSFieldAI may link to official websites, news publishers, databases, YouTube channels,
          and other third-party services. We do not control those services and cannot guarantee their
          accuracy, availability, security, or continued publication.
        </p>
        <p>
          An external link or embedded video is provided for context or convenience. It does not mean
          that EditSFieldAI endorses the creator, product, statement, advertisement, or service shown
          there.
        </p>
      </LegalSection>

      <LegalSection title="Corrections and updates">
        <p>
          We welcome reports about outdated, unclear, or incorrect information. Content may be revised
          when Rockstar publishes new material, the released game changes, or a reliable source shows
          that a detail needs correction. Updates do not create a guarantee that every page is current
          at every moment.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
