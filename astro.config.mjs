// @ts-check
import { defineConfig } from 'astro/config';

// Static output. Set `site` to the final deploy URL so canonical + OG tags resolve absolutely.
export default defineConfig({
  site: 'https://hanoi-one-month.pages.dev',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
