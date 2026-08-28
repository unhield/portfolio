/**
 * Raj Joshi Portfolio — Central Site Identity Configuration
 */

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface SiteConfig {
  name: string;
  title: string;
  positioning: string;
  description: string;
  url: string;
  author: string;
  email: string;
  location: string;
  social: {
    github: string;
    linkedin: string;
  };
  nav: NavItem[];
}

export const siteConfig: SiteConfig = {
  name: 'Raj Joshi',
  title: 'Raj Joshi — Business Analytics · Business Intelligence · Decision Systems · Research',
  positioning: 'Business Analytics · Business Intelligence · Decision Systems · Research',
  description: 'Professional portfolio and analytical case studies of Raj Joshi. Specializing in Business Analytics, Business Intelligence, Decision Systems, and Empirical Consumer Research.',
  url: 'https://www.rajjoshi.dev',
  author: 'Raj Joshi',
  email: 'rajjoshi.pu@gmail.com',
  location: 'Based in Gujarat, India · Open to International Opportunities & Relocation',
  social: {
    github: 'https://github.com/unhield',
    linkedin: 'https://linkedin.com/in/rajjoshi0408',
  },
  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Research', href: '/research/' },
    { label: 'About', href: '/about/' },
    { label: 'Resume', href: '/resume/' },
    { label: 'Contact', href: '/contact/' },
  ],
} as const;
