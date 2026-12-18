import type { ProjectSlide } from './projectGallery';

export const tabletProjectCover = {
	src: '/assets/mobile-index-kurama-source.png', width: 542, height: 723,
	offsetX: 1, offsetY: .25
};

export const mobileProjectDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore";
export const landscapeProjectDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud ";

// The repeated sample project in the updated Survol and project frames.
export const mdvProject = {
	slug: 'mdv', title: 'MDV', start: 2023, end: 2023,
	type: 'Résidentiel', status: 'Complété',
	image: '/assets/survol-staircase.png',
	details: [
		'TYPE : RÉSIDENTIEL',
		'LIEU : QUÉBEC, CA',
		'STATUT : COMPLÉTÉ',
		'ANNÉE : 2023',
		'SUPERFICIE : 1000 PI2',
		'ENTREPRENEUR : LES CONSTRUCTIONS SOLAM INC.',
		'INGÉNIEUR : MFDSLKVNSMDFLKVMSDFLKVM'
	]
};

// Frames supplied for this revision cover slides 06–10. The first five retain
// the project's existing Grande-Allée photography until their designs arrive.
const openingImages = [
	'2927-2132-img203GrandeAllee1.png',
	'2888-347-img185GrandeAllee1.png',
	'2973-295-imgOverviewThumbnail4.png',
	'2973-295-imgOverviewThumbnail1.png',
	'2973-295-imgOverviewThumbnail6.png'
];

export const mdvSlides: ProjectSlide[] = [
	...openingImages.map((asset, index): ProjectSlide => ({
		kind: 'image', src: `/assets/${asset}`, flip: false, format: 'inset',
		imageNumber: index + 1, imageTotal: 9
	})),
	{ kind: 'image', src: '/assets/project-mdv-06.png', flip: false, format: 'portrait', imageNumber: 6, imageTotal: 9,
		tablet: tabletProjectCover,
		mobile: { src: '/assets/mobile-project-staircase-source.png', width: 361, height: 534, offsetX: .5, offsetY: -.23, landscapeSrc: '/assets/mobile-project-staircase-source.png', landscapeWidth: 244, landscapeHeight: 362 } },
	{ kind: 'image', src: '/assets/project-mdv-07.png', flip: false, format: 'inset', imageNumber: 7, imageTotal: 9,
		mobile: { src: '/assets/mobile-project-door-source.png', width: 362, height: 482, offsetY: .77, position: '50.24% 50%', landscapeSrc: '/assets/mobile-project-door-source.png', landscapeWidth: 478, landscapeHeight: 362, landscapePosition: '63.5% 50%' } },
	{ kind: 'image', src: '/assets/project-mdv-08.png', flip: false, format: 'inset', imageNumber: 8, imageTotal: 9 },
	{ kind: 'image', src: '/assets/project-mdv-09.png', flip: false, format: 'drawing', imageNumber: 9, imageTotal: 9 },
	{ kind: 'text' }
];

// Placeholder copy is present verbatim in the supplied text-slide design.
export const projectDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut\nlabore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris\nnisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit\nesse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur adipiscing elit,\nsed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,\nquis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure\ndolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum\ndolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore\nmagna aliqua.  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor\nincididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation\nullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in\nvoluptate velit esse cillum dolore eu fugiat nulla pariatur.";
