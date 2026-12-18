<script lang="ts">
	import { projectSlides } from './projectGallery';
	import type { indexProjects } from './indexProjects';
	let { project }: { project: (typeof indexProjects)[number] } = $props();
	let imageIndex = $state(0);
	const images = $derived([
		['KURAMA', 'LABOUBOU'].includes(project.title) ? '/assets/mobile-index-kurama-source.png' : project.preview.src,
		...projectSlides(project.gallerySlug).flatMap(slide => slide.kind === 'image' ? [slide.src] : [])
	].filter((src, i, all) => all.indexOf(src) === i));
	function advance(direction: number) { imageIndex = (imageIndex + direction + images.length) % images.length; }
	function key(event: KeyboardEvent) {
		if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
		event.preventDefault();
		event.stopPropagation();
		advance(event.key === 'ArrowRight' ? 1 : -1);
	}
</script>

<div class="mobile-preview" role="group" aria-label={`Images du projet ${project.title}`}>
	<a class="preview-photo" href={`/projet/${project.slug}`} aria-label={`Ouvrir le projet ${project.title}`} onkeydown={key}>
		<img src={images[imageIndex]} alt={`${project.title} — aperçu ${imageIndex + 1} sur ${images.length}`} />
	</a>
	<button class="preview-previous" onclick={() => advance(-1)} onkeydown={key} aria-label={`Image précédente de ${project.title}`}><picture><source media="(min-width: 600px) and (max-width: 1199px) and (min-height: 600px), (min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse)" srcset="/assets/tablet-preview-previous.svg" /><img src="/assets/mobile-preview-previous.svg" alt="" /></picture></button>
	<button class="preview-next" onclick={() => advance(1)} onkeydown={key} aria-label={`Image suivante de ${project.title}`}><picture><source media="(min-width: 600px) and (max-width: 1199px) and (min-height: 600px), (min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse)" srcset="/assets/tablet-preview-next.svg" /><img src="/assets/mobile-preview-next.svg" alt="" /></picture></button>
</div>

<style>
	.mobile-preview { position: relative; height: 365px; }
	.preview-photo {
		position: absolute;
		left: calc(50% + .5px);
		top: calc(50% + 2.3px);
		transform: translate(-50%, -50%);
		width: min(209px, calc(100% - 80px));
		aspect-ratio: 209 / 279;
	}
	.preview-photo img { width: 100%; height: 100%; object-fit: cover; }
	button { position: absolute; top: calc(50% - 16.7px); width: 44px; height: 44px; display: grid; place-items: center; }
	.preview-previous { left: -20px; }
	.preview-next { right: -20px; }
	@media (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.mobile-preview {
			position: fixed;
			z-index: 25;
			left: calc(41.666667vw + 3.5px);
			top: calc(50svh - .5px);
			transform: translate(-50%, -50%);
			width: 209px;
			height: min(279px, calc(100svh - 80px));
		}
		.preview-photo { inset: 0; transform: none; width: 100%; height: 100%; }
		.preview-previous { left: -103px; top: calc(50% - 12.8px); }
		.preview-next { display: none; }
	}
	@media (min-width: 600px) and (max-width: 1199px) and (min-height: 600px),
		(min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse) {
		.mobile-preview { height: 496.38px; }
		.preview-photo { left: 50%; top: calc(50% - 3.25px); width: min(304px, calc(100% - 80px)); aspect-ratio: 304 / 406; }
		button { top: calc(50% - 44.84px); }
	}
</style>
