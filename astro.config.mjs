import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { remarkLinkCard } from './src/plugins/remark-link-card.js';
import { site } from './src/site.config';

export default defineConfig({
  site: site.url,
  adapter: vercel(),
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkLinkCard],
  },
  image: {
    // Notion がホストする画像（S3）を Astro の画像パイプラインで扱う
    remotePatterns: [{ protocol: 'https', hostname: '**.amazonaws.com' }],
  },
});
