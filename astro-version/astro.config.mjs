import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://portfolio-arnaud.pages.dev',
  integrations: [mdx()],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  },
  build: {
    inlineStylesheets: 'always'
  },
  markdown: {
    shikiConfig: {
      theme: 'github-light'
    }
  },
  server: {
    port: 4321,
    host: true
  }
});
