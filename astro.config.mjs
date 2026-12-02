// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://mattm.cc',
	integrations: [
		sitemap({
			// Keep the direct-link case study out of discovery until it is listed.
			filter: (url) => new URL(url).pathname.replace(/\/$/, '') !== '/case-studies/which-contract-terms-apply',
		}),
	],
});
