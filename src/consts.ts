// ==========================================================================
// Warlife — Global site configuration
// Centralized settings used across layouts, SEO, and AdSense.
// ==========================================================================

export const SITE = {
  name: 'Warlife',
  tagline: 'Stories, Philosophy & the World',
  description:
    'Warlife is a literary journal by Aman Jaiman — tales of bravery, reflections on philosophy, and observations of the human condition.',
  author: 'Aman Jaiman',
  email: 'hello@warlife.in',
  locale: 'en_US',
  // Used for Organization / WebSite structured data
  url: 'https://warlife.in',
  logo: '/images/author-photo.jpeg',
  defaultImage: '/images/hero-banner.webp',
};

// Replace with your real AdSense publisher ID (e.g. "ca-pub-1234567890123456").
// Leave empty to render tasteful placeholders instead of live ad code.
export const ADSENSE = {
  client: '', // e.g. 'ca-pub-XXXXXXXXXXXXXXXX'
  slots: {
    inArticle: '',   // numeric slot id for in-article unit
    display: '',      // numeric slot id for display unit
  },
};

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const SOCIAL = [
  { label: 'Twitter / X', href: 'https://twitter.com', key: 'twitter' },
  { label: 'Instagram', href: 'https://instagram.com', key: 'instagram' },
];

export const CATEGORIES = [
  'Stories',
  'World',
  'Philosophy',
  "Brave's Stories",
  'Uncategorized',
];

// Helper: turn any string into a URL-safe slug (matches CMS + category routes)
export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
