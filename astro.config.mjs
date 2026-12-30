import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

const isGitHubPages = Boolean(process.env.GITHUB_ACTIONS);

// https://astro.build/config
export default defineConfig({
  site: 'https://maikepz.github.io',
  base: isGitHubPages ? '/tia-chabela' : '/',
  integrations: [
    tailwind({
      applyBaseStyles: true,
    }),
  ],
  server: {
    host: true,
    port: 4321,
  },
  preview: {
    host: true,
    port: 4321,
  },
});
