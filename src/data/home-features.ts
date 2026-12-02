import type { CollectionEntry } from 'astro:content';

type HomeFeature = {
	href: string;
	image: string;
	description?: string;
	imageFit?: 'contain' | 'logo' | 'artwork';
} & (
	| { collection: 'caseStudies'; id: CollectionEntry<'caseStudies'>['id'] }
	| { collection: 'philosophy'; id: CollectionEntry<'philosophy'>['id'] }
);

export const homeFeatures: HomeFeature[] = [
	{
		collection: 'caseStudies',
		id: 'dremio-enterprise-systems',
		href: '/case-studies/dremio-enterprise-systems/',
		image: '/img/home/dremio.svg',
		imageFit: 'logo',
	},
	{
		collection: 'caseStudies',
		id: 'which-contract-terms-apply',
		href: '/case-studies/which-contract-terms-apply/',
		image: '/img/home/audible-logo.png',
		description: 'Expired contracts could look active. The wrong terms could affect royalties. I separated agreement and version status. Drafts stayed visible. Dates showed which terms applied.',
		imageFit: 'logo',
	},
	{
		collection: 'caseStudies',
		id: 'autodesk-composing-the-transition',
		href: '/case-studies/autodesk-composing-the-transition/',
		image: '/img/home/autodesk.webp',
		imageFit: 'contain',
	},
];
