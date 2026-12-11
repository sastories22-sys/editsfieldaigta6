export interface CategoryMeta {
  key: string;
  name: string;
  pluralName: string;
  href: string;
  sectionTitle: string;
  sectionIntro: string;
  exploreLabel: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    key: 'characters',
    name: 'Characters',
    pluralName: 'Characters',
    href: '/category/characters',
    sectionTitle: 'GTA 6 Characters – Complete Character Database',
    sectionIntro:
      'Every confirmed GTA VI character in one encyclopedia: Lucia and Jason, the supporting cast around them, and the roles each plays in the Leonida story. Each profile covers confirmed background, story connections, and what official material reveals, clearly separating fact from expectation.',
    exploreLabel: 'Explore All Characters',
  },
  {
    key: 'missions',
    name: 'Missions & Story',
    pluralName: 'Missions & Story',
    href: '/category/missions',
    sectionTitle: 'GTA 6 Missions & Story Database',
    sectionIntro:
      'The story of GTA VI, mapped. Our mission walkthroughs organize every confirmed beat from official trailers into the structure players expect, and explain the two-protagonist system without inventing content Rockstar has not shown.',
    exploreLabel: 'Explore All Missions',
  },
  {
    key: 'vehicles',
    name: 'Vehicles',
    pluralName: 'Vehicles',
    href: '/category/vehicles',
    sectionTitle: 'GTA 6 Vehicles Database',
    sectionIntro:
      'From Vice City strip cars to wetland airboats, the GTA VI vehicle list reflects modern Florida. Each entry covers the vehicle class, its real-world design inspiration, and what it means for handling and missions.',
    exploreLabel: 'Explore All Vehicles',
  },
  {
    key: 'locations',
    name: 'Map & Locations',
    pluralName: 'Locations',
    href: '/category/locations',
    sectionTitle: 'Interactive GTA VI Map & Locations',
    sectionIntro:
      'Leonida is the largest, most varied map Rockstar has built. These location guides cover every confirmed region, from the neon beachfront of Vice City to the smuggling islands of the Keys, and explain how the pieces connect.',
    exploreLabel: 'Explore All Locations',
  },
  {
    key: 'guides',
    name: 'Guides',
    pluralName: 'Guides',
    href: '/category/guides',
    sectionTitle: 'Gameplay Guides & Mechanics',
    sectionIntro:
      'Practical, tested advice for playing GTA VI: how the first hours work, how money is made, how combat and stealth actually behave in a city that watches back. Written to help, not to pad.',
    exploreLabel: 'Explore All Guides',
  },
  {
    key: 'cheats',
    name: 'Cheats & Codes',
    pluralName: 'Cheats & Codes',
    href: '/category/cheats',
    sectionTitle: 'GTA 6 Cheats & Codes Database',
    sectionIntro:
      'A post-launch cheats database with a spine: no fabricated codes, no clickbait lists. Find the 91-mission unlock gate, challenge requirements, cross-reported D-pad inputs, and honest notes where reputable guides disagree.',
    exploreLabel: 'Explore All Cheats',
  },
  {
    key: 'animals',
    name: 'Animals & Wildlife',
    pluralName: 'Animals & Wildlife',
    href: '/category/animals',
    sectionTitle: 'Animals & Wildlife of Leonida',
    sectionIntro:
      'GTA VI\'s ecosystem is the richest in the series. Alligators, flamingos, sharks, and panthers are gameplay, not decoration. Here is every confirmed species and the habitat it lives in.',
    exploreLabel: 'Explore All Wildlife',
  },
  {
    key: 'businesses',
    name: 'Properties & Businesses',
    pluralName: 'Properties & Businesses',
    href: '/category/businesses',
    sectionTitle: 'Properties, Shops & Businesses',
    sectionIntro:
      'Buying, owning, and robbing businesses is the GTA engine of progress. This section tracks confirmed properties and shops in Leonida, plus what series history says to expect from ownership gameplay.',
    exploreLabel: 'Explore All Properties',
  },
  {
    key: 'streamers',
    name: 'Streamers & Playthroughs',
    pluralName: 'Streamers',
    href: '/category/streamers',
    sectionTitle: 'GTA VI Streamers & Full Playthroughs',
    sectionIntro:
      'Finding the right GTA VI playthrough is a skill: the wrong one spoils the story, the wrong format wastes your time. This section explains the playthrough types and lists channels worth your time once content exists to judge.',
    exploreLabel: 'Explore All Streamers',
  },
  {
    key: 'comparisons',
    name: 'Comparisons',
    pluralName: 'Comparisons',
    href: '/category/comparisons',
    sectionTitle: 'GTA VI vs GTA V Comparison',
    sectionIntro:
      'What actually changed between GTA V and GTA VI? These comparisons stick to confirmed differences, map design, protagonists, wildlife, technology, and skip the hype.',
    exploreLabel: 'Explore All Comparisons',
  },
  {
    key: 'technical',
    name: 'Technical & Platforms',
    pluralName: 'Technical',
    href: '/category/technical',
    sectionTitle: 'Technical & Platform Information',
    sectionIntro:
      'Platforms, performance targets, release timing, and the technical details behind GTA VI, clearly separated into what Rockstar has confirmed and what is still unknown.',
    exploreLabel: 'Explore All Technical Info',
  },
  {
    key: 'discoveries',
    name: 'Updates & Discoveries',
    pluralName: 'Updates',
    href: '/category/discoveries',
    sectionTitle: 'Latest Official Updates & Discoveries',
    sectionIntro:
      'The confirmation timeline: every official Rockstar announcement in order, with sources. If a claim is not on this timeline, treat it as a rumor.',
    exploreLabel: 'Explore All Updates',
  },
  {
    key: 'faqs',
    name: 'FAQ',
    pluralName: 'FAQ',
    href: '/category/faqs',
    sectionTitle: 'Frequently Asked Questions',
    sectionIntro:
      'Straight answers to the questions players ask most about GTA VI: release date, platforms, map, characters, price, and cheats. Every confirmed answer carries its source, and every unknown is labeled honestly as unknown.',
    exploreLabel: 'Explore All Questions',
  },
  {
    key: 'articles',
    name: 'Articles',
    pluralName: 'Articles',
    href: '/category/articles',
    sectionTitle: 'Popular GTA 6 Articles',
    sectionIntro:
      'The most useful GTA VI writing on EditSFieldAI: trailer analysis, map deep dives, and the guides readers use most. Every article links into the knowledge database behind it.',
    exploreLabel: 'Explore All Articles',
  },
];

export const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.key, c]));

export function categoryOf(key: string): CategoryMeta | undefined {
  return CATEGORY_MAP.get(key);
}
