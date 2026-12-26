import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://arnaudduflot.com',
  trailingSlash: 'always',
  integrations: [mdx()],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  },
  build: {
    format: 'directory',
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
