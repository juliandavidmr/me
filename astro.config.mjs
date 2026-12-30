import { defineConfig, sessionDrivers } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import robotsTxt from 'astro-robots-txt';
import mdx from '@astrojs/mdx';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare(),
  session: {
    driver: sessionDrivers.lruCache(),
  },
  // base: '.', // Set a path prefix.
  // Use to generate your sitemap and canonical URLs in your final build.
  site: 'https://iamjuliand.com/',

  // Preserve legacy Blogger URLs that end in `.html`.
  trailingSlash: 'ignore',
  build: {
    format: 'file',
  },

  // Writing went from 8 pages to 2; keep the retired page URLs alive.
  redirects: Object.fromEntries(
    [3, 4, 5, 6, 7, 8].map((page) => [`/posts/${page}`, '/posts/2']),
  ),

  markdown: {
    shikiConfig: {
      // Choose from Shiki's built-in themes (or add your own)
      // https://github.com/shikijs/shiki/blob/main/docs/themes.md
      theme: 'monokai',
    },
  },

  integrations: [
    react(),
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/dead-projects'),
    }),
    robotsTxt({
      policy: [
        {
          userAgent: '*',
          allow: '/',
        },
      ],
    }),
  ],
  vite: {
    optimizeDeps: {
      // Prebundle the worker renderer and actions together to avoid stale chunks and duplicate React instances.
      include: [
        'react',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'react-dom',
        'react-dom/server',
        'astro/actions/runtime/entrypoints/route.js',
        'astro/actions/runtime/entrypoints/server.js',
      ],
      exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util'],
    },
    plugins: [tailwindcss()],
  },
});
