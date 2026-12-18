<script lang="ts">
	import Header from '$lib/Header.svelte';
	import { mdvProject } from '$lib/mdvProject';

	// Figma repeats the same MDV sample photograph in all twelve positions.
	const photographs = Array.from({ length: 12 }, () => mdvProject);
</script>

<svelte:head><title>Survol — Bureau Normal</title></svelte:head>

<div class="survol-page" data-node-id="3725:2323" data-hover-node-id="3725:2338">
	<Header minimal />
	<div class="gallery-container">
		<main id="main" class="survol-gallery" aria-label="Survol des projets">
			{#each photographs as photograph, i}
				<a
					class="gallery-tile"
					href={`/projet/${photograph.slug}`}
					aria-label={`${photograph.title} — ouvrir le projet`}
					data-node-id="3726:2284"
				>
					<img
						src={photograph.image}
						alt=""
						loading={i < 8 ? 'eager' : 'lazy'}
					/>
					<span class="project-name" aria-hidden="true" data-node-id="3727:1928">{photograph.title}</span>
				</a>
			{/each}
		</main>
	</div>
</div>

<style>
	.survol-page {
		min-height: 100svh;
		padding-inline: 20px;
		background: #fff;
		color: #000;
		font-size: 12px;
		font-weight: 400;
		font-stretch: 100%;
		font-variation-settings: 'ital' 0, 'wdth' 100;
		text-transform: uppercase;
	}
	.gallery-container {
		container-type: inline-size;
		padding-top: 16px;
	}
	.survol-gallery {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 8px;
	}
	.gallery-tile {
		display: block;
		position: relative;
		min-width: 0;
		aspect-ratio: 1;
		overflow: hidden;
	}
	.gallery-tile img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.project-name {
		position: absolute;
		left: 50%;
		top: calc(50% + 2.2px);
		transform: translate(-50%, -50%);
		width: max-content;
		max-width: calc(100% - 24px);
		font-size: 12px;
		line-height: 14px;
		letter-spacing: .35px;
		text-align: center;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: .4em;
		opacity: 0;
		pointer-events: none;
	}
	.gallery-tile:focus-visible img { opacity: 0; }
	.gallery-tile:focus-visible .project-name { opacity: 1; }
	@media (hover: hover) and (pointer: fine) {
		.gallery-tile:hover img { opacity: 0; }
		.gallery-tile:hover .project-name { opacity: 1; }
	}
	.gallery-tile:focus-visible { outline-offset: 2px; }
	@media (max-width: 899px) {
		.survol-gallery {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 4px;
		}
	}
	@media (max-width: 599px), (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.survol-page { padding-inline: 20px; }
		.survol-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px; }
	}
	@media (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.survol-gallery { grid-template-columns: repeat(4, minmax(0, 1fr)); }
	}
	@media (min-width: 600px) and (max-width: 1199px) and (min-height: 600px),
		(min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse) {
		.survol-gallery { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; margin-right: 1px; }
	}
</style>
