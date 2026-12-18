import { error } from '@sveltejs/kit';
import { projects } from '$lib/data';
import { indexProjects } from '$lib/indexProjects';
import { projectSlides } from '$lib/projectGallery';
import { mdvProject, mdvSlides, tabletProjectCover } from '$lib/mdvProject';
import type { PageLoad } from './$types';

type Slides = ReturnType<typeof projectSlides>;

function resolveInitialSlide(slides: Slides, params: URLSearchParams, fallback = 0): number {
	if (params.has('image')) {
		const imageNumber = Number(params.get('image'));
		const byImage = slides.findIndex(
			(slide) => slide.kind === 'image' && slide.imageNumber === imageNumber
		);
		if (byImage >= 0) return byImage;
	}

	const slideNumber = Number(params.get('slide') ?? fallback + 1);
	const isValid = Number.isInteger(slideNumber) && slideNumber >= 1 && slideNumber <= slides.length;
	return isValid ? slideNumber - 1 : fallback;
}

export const load: PageLoad = ({ params, url }) => {
	const collection = params.slug.startsWith('index-') ? indexProjects : [mdvProject, ...projects];
	const index = collection.findIndex((p) => p.slug === params.slug);
	if (index < 0) error(404, 'Projet introuvable');

	const project = collection[index];
	const gallerySlug = 'gallerySlug' in project && typeof project.gallerySlug === 'string'
		? project.gallerySlug : project.slug;
	const slides = project.slug === mdvProject.slug ? mdvSlides : projectSlides(gallerySlug);
	// Keep the tablet preview and its opened photograph consistent.
	if (['KURAMA', 'LABOUBOU'].includes(project.title)) {
		const firstPhoto = slides.findIndex((slide) => slide.kind === 'image');
		const cover = slides[firstPhoto];
		if (cover?.kind === 'image') slides[firstPhoto] = { ...cover, tablet: tabletProjectCover };
	}
	const count = collection.length;

	return {
		slides,
		initialSlide: resolveInitialSlide(slides, url.searchParams, project.slug === 'mdv' ? 5 : 0),
		initialDetails: url.searchParams.get('details') === '1',
		details: 'details' in project ? project.details : [
			`TYPE : ${project.type.toUpperCase()}`,
			`STATUT : ${project.status.toUpperCase()}`,
			`ANNÉE : ${project.end}`
		],
		project,
		previous: collection[(index + count - 1) % count].slug,
		next: collection[(index + 1) % count].slug
	};
};
