// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// The live site is served at www; the bare domain redirects here.
	site: 'https://www.rosehillheritagefoundation.org',
	integrations: [
		sitemap({
			// The post-signup confirmation page should not appear in search results.
			filter: (page) => !page.includes('/volunteer/thanks'),
		}),
	],
});
