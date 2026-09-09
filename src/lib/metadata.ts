/**
 * Raj Joshi Portfolio — Metadata and Structured Data Utilities
 */

import { siteConfig } from '../data/site';

export interface PageMetadataProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
}

export function formatPageTitle(pageTitle?: string): string {
  if (!pageTitle) {
    return siteConfig.title;
  }
  if (pageTitle.includes('|') || pageTitle.endsWith(siteConfig.name)) {
    return pageTitle;
  }
  return `${pageTitle} — ${siteConfig.name}`;
}

export function resolveCanonicalUrl(path?: string): string {
  if (!path) return siteConfig.url;
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${cleanPath}`;
}

export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: 'Business Analytics & Business Intelligence',
    url: siteConfig.url,
    email: siteConfig.email,
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Parul University',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'INTI International University',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Saurashtra University',
      },
    ],
  };
}
