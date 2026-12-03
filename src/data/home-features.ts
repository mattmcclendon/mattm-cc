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
		description: 'I worked with Dremio’s founder to redesign AWS onboarding. We cut the time from signup to a workspace with connected data by 75%.',
		imageFit: 'logo',
	},
	{
		collection: 'caseStudies',
		id: 'which-contract-terms-apply',
		href: '/case-studies/which-contract-terms-apply/',
		image: '/img/home/audible-logo.png',
		description: 'Through Punchcut, I design Audible’s contract tools so content teams can see which terms apply and where they can distribute a title.',
		imageFit: 'logo',
	},
	{
		collection: 'caseStudies',
		id: 'autodesk-composing-the-transition',
		href: '/case-studies/autodesk-composing-the-transition/',
		image: '/img/home/autodesk.webp',
		description: 'I worked with Autodesk’s product, engineering, support, and operations teams to redesign how software licensing worked across products.',
		imageFit: 'contain',
	},
];
