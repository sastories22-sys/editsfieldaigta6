export interface SiteNavLink {
  href: string;
  label: string;
}

export const SITE_NAV_LINKS: SiteNavLink[] = [
  { href: '/category/characters', label: 'Characters' },
  { href: '/category/missions', label: 'Missions' },
  { href: '/category/vehicles', label: 'Vehicles' },
  { href: '/category/locations', label: 'Map' },
  { href: '/category/guides', label: 'Guides' },
  { href: '/category/cheats', label: 'Cheats' },
  { href: '/category/streamers', label: 'Streamers' },
  { href: '/category/articles', label: 'Articles' },
];

export const LEGAL_NAV_LINKS: SiteNavLink[] = [
  { href: '/contact', label: 'Contact Us' },
  { href: '/legal', label: 'Legal Information' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-of-use', label: 'Terms of Use' },
  { href: '/disclaimer', label: 'Disclaimer' },
];

export const SEARCH_NAV_LINK: SiteNavLink = {
  href: '/search',
  label: 'Search the database',
};
