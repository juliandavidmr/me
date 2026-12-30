import { AppConfig } from '@/utils/AppConfig';
import {
  CONTACT_EMAIL,
  featuredProjects,
  otherProjects,
} from '@/utils/Projects';

export const SITE_URL = 'https://iamjuliand.com';
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export type JsonLd = Record<string, unknown>;

export const personSchema = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Julian David Mora Ramos',
  alternateName: 'Julian David',
  url: `${SITE_URL}/`,
  jobTitle: 'Senior Product Engineer',
  description: AppConfig.description,
  email: `mailto:${CONTACT_EMAIL}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bogotá',
    addressCountry: 'CO',
  },
  sameAs: [
    'https://github.com/juliandavidmr',
    'https://www.linkedin.com/in/juliandavidmr/',
    'https://claude.ai/u/iamjuliand',
  ],
  knowsAbout: [
    'AI Product Engineering',
    'Frontend Systems',
    'TypeScript',
    'React',
    'Astro',
    'Node.js',
    'Bun',
    'Python',
    'AI Agents',
    'Model Context Protocol (MCP)',
    '3D Web Configurators',
    'WebAssembly',
    'Cloudflare Workers',
  ],
});

export const websiteSchema = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: AppConfig.site_name,
  description: AppConfig.description,
  publisher: {
    '@id': PERSON_ID,
  },
});

export const profilePageSchema = (url: string): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url,
  mainEntity: {
    '@id': PERSON_ID,
  },
});

export const projectsCollectionSchema = (url: string): JsonLd => {
  const items = [
    ...featuredProjects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: project.name,
        description: project.description,
        url: project.demo,
        applicationCategory: project.category,
        operatingSystem: 'Web',
        author: {
          '@id': PERSON_ID,
        },
        ...(project.stack ? { keywords: project.stack.join(', ') } : {}),
      },
    })),
    ...otherProjects.map((project, index) => ({
      '@type': 'ListItem',
      position: featuredProjects.length + index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: project.name,
        description: project.description,
        url: project.href.startsWith('http')
          ? project.href
          : `${SITE_URL}${project.href}`,
        applicationCategory: project.category,
        operatingSystem: 'Web',
        author: {
          '@id': PERSON_ID,
        },
        ...(project.stack ? { keywords: project.stack.join(', ') } : {}),
      },
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects — Julian David',
    url,
    description:
      'Independent projects in AI, interactive products, and browser tools by Julian David Mora Ramos.',
    author: {
      '@id': PERSON_ID,
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items,
    },
  };
};

interface BlogPostingInput {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  inLanguage: 'en' | 'es';
  keywords?: string[];
  image?: string;
}

export const blogPostingSchema = ({
  headline,
  description,
  url,
  datePublished,
  dateModified,
  authorName,
  inLanguage,
  keywords,
  image,
}: BlogPostingInput): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline,
  description,
  url,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': url,
  },
  datePublished,
  dateModified,
  inLanguage,
  author: {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: authorName,
  },
  publisher: {
    '@id': PERSON_ID,
  },
  ...(keywords && keywords.length > 0 ? { keywords: keywords.join(', ') } : {}),
  ...(image ? { image } : {}),
});

export const breadcrumbSchema = (
  items: { name: string; url: string }[],
): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});
