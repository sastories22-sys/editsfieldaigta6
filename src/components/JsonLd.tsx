interface JsonLdProps {
  data: Record<string, unknown>;
}

function JsonLdScript({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://editsfieldai.com#organization',
        name: 'EditSFieldAI',
        url: 'https://editsfieldai.com',
        description:
          'An independent Grand Theft Auto VI knowledge base covering characters, missions, vehicles, locations, guides, and gameplay information.',
      }}
    />
  );
}

export function WebSiteJsonLd() {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': 'https://editsfieldai.com#website',
        name: 'EditSFieldAI',
        url: 'https://editsfieldai.com',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://editsfieldai.com/search?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.label,
          ...(item.href ? { item: `https://editsfieldai.com${item.href}` } : {}),
        })),
      }}
    />
  );
}

export function WebPageJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: `https://editsfieldai.com${path}`,
        inLanguage: 'en-US',
        isPartOf: { '@id': 'https://editsfieldai.com#website' },
        publisher: { '@id': 'https://editsfieldai.com#organization' },
      }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  slug,
  category,
}: {
  title: string;
  description: string;
  slug: string;
  category: string;
}) {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        mainEntityOfPage: `https://editsfieldai.com/entry/${slug}`,
        articleSection: category,
        author: { '@type': 'Organization', name: 'EditSFieldAI' },
        publisher: { '@type': 'Organization', name: 'EditSFieldAI' },
      }}
    />
  );
}
