import type { MarkdownInstance } from 'astro';

export interface IFrontmatter {
  title: string;
  description: string;
  pubDate: string;
  imgSrc: string;
  imgAlt: string;
  draft: boolean;
}

export interface PostFrontmatter extends IFrontmatter {
  updatedDate?: string;
  author?: string;
  tags?: string[];
  images?: string[];
  heroLayout?: 'normal' | 'wide' | 'full' | 'bleed' | 'screen';
  lang?: string;
}

export interface PostEntry {
  year: string;
  month: string;
  slug: string;
  url: string;
  frontmatter: PostFrontmatter;
  Content: MarkdownInstance<PostFrontmatter>['Content'];
}

const SPANISH_DIACRITICS = /[áéíóúñ¿¡]/i;
const SPANISH_WORDS =
  /\b(cómo|para|con|una|los|las|del|por|qué|más|sobre|usando|historia|sueño|reflexión|error|elegir|guiado|configurar|enmascarar)\b/i;

export const detectPostLang = (
  frontmatter: Pick<PostFrontmatter, 'lang' | 'title' | 'description'>,
): 'en' | 'es' => {
  if (frontmatter.lang === 'en' || frontmatter.lang === 'es') {
    return frontmatter.lang;
  }
  const sample = `${frontmatter.title ?? ''} ${frontmatter.description ?? ''}`;
  if (SPANISH_DIACRITICS.test(sample) || SPANISH_WORDS.test(sample)) {
    return 'es';
  }
  return 'en';
};

export const sortByDate = <
  T extends { frontmatter: Pick<IFrontmatter, 'pubDate'> },
>(
  posts: T[],
) =>
  [...posts].sort(
    (a, b) =>
      new Date(b.frontmatter.pubDate).valueOf() -
      new Date(a.frontmatter.pubDate).valueOf(),
  );

export const getAllPosts = (): PostEntry[] => {
  const modules = import.meta.glob<MarkdownInstance<PostFrontmatter>>(
    '../data/posts/*/*/*.md',
    { eager: true },
  );

  const entries = Object.entries(modules).map(([file, post]) => {
    const match = file.match(/data\/posts\/(\d{4})\/(\d{2})\/([^/]+)\.md$/);
    if (!match?.[1] || !match[2] || !match[3]) {
      throw new Error(`Unexpected post path: ${file}`);
    }
    const year = match[1];
    const month = match[2];
    const slug = match[3];
    return {
      year,
      month,
      slug,
      url: `/${year}/${month}/${slug}`,
      frontmatter: post.frontmatter,
      Content: post.Content,
    };
  });

  return sortByDate(entries);
};
