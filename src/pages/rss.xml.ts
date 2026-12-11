import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';

import { AppConfig } from '@/utils/AppConfig';
import { getAllPosts } from '@/utils/Posts';

export const GET: APIRoute = async (context) =>
  rss({
    title: AppConfig.title,
    description: AppConfig.description,
    site: context.site!,
    items: getAllPosts().map((post) => ({
      title: post.frontmatter.title.trim(),
      pubDate: new Date(post.frontmatter.pubDate),
      description: post.frontmatter.description,
      link: post.url,
    })),
    customData: `<language>en-us</language>`,
  });
