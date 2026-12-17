<script lang="ts">
	import { untrack } from 'svelte';
	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import Header from '$lib/Header.svelte';
	import { projectDescription } from '$lib/mdvProject';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let slide = $state(untrack(() => data.initialSlide));
	let detailsOpen = $state(untrack(() => data.initialDetails));
	const current = $derived(data.slides[slide]);
	const counter = $derived(`${String(slide + 1).padStart(2, '0')}/${String(data.slides.length).padStart(2, '0')}`);
	const frameId = $derived(current.kind === 'text' ? '3725:2386'
		: current.format === 'drawing' ? (detailsOpen ? '3725:2373' : '3725:2380')
		: current.format === 'portrait' ? '3725:2353'
		: slide === 7 ? '3725:2366' : '3725:2359');
	let gesture: { x: number; y: number } | null = null;
	let lastSwipeAt = 0;

	function updateUrl() {
		const url = new URL(page.url);
		url.searchParams.delete('image');
		url.searchParams.set('slide', String(slide + 1));
		if (detailsOpen) url.searchParams.set('details', '1');
		else url.searchParams.delete('details');
		replaceState(url, page.state);
	}
	function advance(direction: number) {
		slide = (slide + direction + data.slides.length) % data.slides.length;
		updateUrl();
	}
	function toggleDetails() {
		detailsOpen = !detailsOpen;
		updateUrl();
	}
	function key(event: KeyboardEvent) {
		if (event.altKey || event.ctrlKey || event.metaKey ||
			(event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable="true"]'))) return;
		if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
			event.preventDefault();
			advance(event.key === 'ArrowRight' ? 1 : -1);
		} else if (event.key === 'Escape' && detailsOpen) {
			detailsOpen = false;
			updateUrl();
		}
	}
	function pointerDown(event: PointerEvent) {
		if (event.pointerType !== 'touch') return;
		gesture = { x: event.clientX, y: event.clientY };
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	}
	function pointerUp(event: PointerEvent) {
		if (!gesture) return;
		const dx = event.clientX - gesture.x;
		const dy = event.clientY - gesture.y;
		gesture = null;
		if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
			lastSwipeAt = performance.now();
			advance(dx < 0 ? 1 : -1);
		}
	}
	function stepClick(event: MouseEvent, direction: number) {
		// A completed swipe also produces a click on some touch browsers.
		if (event.detail === 0 || performance.now() - lastSwipeAt > 350) advance(direction);
	}
	$effect(() => {
		slide = data.initialSlide;
		detailsOpen = data.initialDetails;
	});
</script>

<svelte:head><title>{data.project.title} — Bureau Normal</title></svelte:head>
<svelte:window onkeydown={key} />

<div class="project-reader" class:show-details={detailsOpen} data-node-id={frameId}>
	<div class="reader-header"><Header minimal /></div>
	<main id="main" class="reader-canvas" aria-label={data.project.title}>
		{#if current.kind === 'text'}
			<p class="reader-description" data-node-id="3727:1981">{projectDescription}</p>
		{:else}
			<img
				class="reader-image"
				class:is-portrait={current.format === 'portrait'}
				class:drawing={current.format === 'drawing'}
				class:flipped={current.flip}
				src={current.src}
				alt={current.format === 'drawing' ? `${data.project.title} — dessin axonométrique` : `${data.project.title} — photographie ${current.imageNumber}`}
				draggable="false"
			/>
		{/if}
		{#each [-1, 1] as direction}
			<button
				class="reader-step"
				class:previous={direction === -1}
				class:next={direction === 1}
				aria-label={direction === -1 ? 'Diapositive précédente' : 'Diapositive suivante'}
				onclick={(event) => stepClick(event, direction)}
				onpointerdown={pointerDown}
				onpointerup={pointerUp}
				onpointercancel={() => (gesture = null)}
			></button>
		{/each}
	</main>
	<div id="project-details" class="reader-details" hidden={!detailsOpen}>
		{#each data.details as detail}<p>{detail}</p>{/each}
	</div>
	<footer class="reader-footer">
		<button class="details-toggle" aria-expanded={detailsOpen} aria-controls="project-details" aria-label={`${detailsOpen ? 'Masquer' : 'Afficher'} les détails du projet ${data.project.title}`} onclick={toggleDetails}>
			<span class="project-label">{data.project.title}</span>
			<span class="details-symbol" aria-hidden="true">{detailsOpen ? '×' : '+'}</span>
		</button>
		<span class="reader-counter" aria-live="polite" aria-atomic="true" aria-label={`Diapositive ${slide + 1} sur ${data.slides.length}`}>{counter}</span>
	</footer>
</div>

<style>
	.project-reader {
		--reader-margin: 20px;
		position: relative;
		isolation: isolate;
		min-height: 100svh;
		background: #fff;
		color: #000;
		font-size: 12px;
		font-weight: 400;
		font-stretch: 100%;
		font-variation-settings: 'ital' 0, 'wdth' 100;
	}
	.reader-header {
		position: absolute;
		z-index: 5;
		inset: 0 var(--reader-margin) auto;
		text-transform: uppercase;
	}
	.reader-canvas { position: relative; min-height: 100svh; }
	.reader-image {
		position: absolute;
		left: 50%;
		top: calc(50% - .5px);
		transform: translate(-50%, -50%);
		width: min(952px, calc(100% - 2 * var(--reader-margin)), calc((100svh - 165px) * 4 / 3));
		aspect-ratio: 4 / 3;
		object-fit: cover;
		user-select: none;
	}
	.reader-image.is-portrait {
		left: calc(50% + .5px);
		top: calc(50% - 2.5px);
		width: min(715px, calc(100% - 2 * var(--reader-margin)), calc((100svh - 165px) * 715 / 952));
		aspect-ratio: 715 / 952;
	}
	.reader-image.drawing {
		left: calc(50% - .5px);
		width: min(583px, calc(100% - 2 * var(--reader-margin)), calc((100svh - 165px) * 583 / 606));
		aspect-ratio: 583 / 606;
		object-fit: contain;
	}
	.reader-image.flipped { transform: translate(-50%, -50%) scaleX(-1); }
	.reader-step {
		position: absolute;
		z-index: 2;
		top: 64px;
		bottom: 52px;
		width: 50%;
		touch-action: pan-y;
	}
	.reader-step.previous { left: 0; cursor: w-resize; }
	.reader-step.next { right: 0; cursor: e-resize; }
	.reader-step:focus-visible { outline-offset: -6px; }
	.reader-description {
		position: relative;
		z-index: 3;
		padding: 80px var(--reader-margin) 80px;
		font-size: 36px;
		line-height: 1.25;
		white-space: pre-wrap;
	}
	.reader-details {
		position: absolute;
		z-index: 4;
		left: var(--reader-margin);
		bottom: 56.9px;
		max-width: calc(100% - 2 * var(--reader-margin));
		line-height: 15px;
		text-transform: uppercase;
	}
	.reader-details p:first-child { line-height: 12px; }
	.reader-footer {
		position: absolute;
		z-index: 5;
		left: var(--reader-margin);
		right: var(--reader-margin);
		bottom: 22.1px;
		display: flex;
		justify-content: space-between;
		align-items: start;
		line-height: 12px;
		text-transform: uppercase;
	}
	.details-toggle { position: relative; display: inline-flex; align-items: start; gap: 8.5px; text-align: left; text-transform: inherit; }
	.details-toggle::after { content: ''; position: absolute; inset: -16px -8px; }
	.project-label { min-width: 27.5px; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: .4em; }
	.details-symbol { position: relative; top: -2.3px; }
	.reader-counter { font-variant-numeric: tabular-nums; }
	@media (max-width: 1699px) {
		.reader-description { white-space: normal; }
	}
	@media (max-width: 1199px), (max-height: 850px) {
		.show-details .reader-image {
			top: calc((100svh - 128px) / 2);
			width: min(952px, calc(100% - 2 * var(--reader-margin)), calc((100svh - 240px) * 4 / 3));
		}
		.show-details .reader-image.is-portrait {
			width: min(715px, calc(100% - 2 * var(--reader-margin)), calc((100svh - 240px) * 715 / 952));
		}
		.show-details .reader-image.drawing {
			width: min(583px, calc(100% - 2 * var(--reader-margin)), calc((100svh - 240px) * 583 / 606));
		}
		.reader-description { font-size: clamp(24px, 2.083333vw, 36px); }
	}
	@media (max-width: 599px) {
		.project-reader { --reader-margin: 16px; }
		.reader-details { font-size: 10px; line-height: 14px; }
		.reader-details p:first-child { line-height: 12px; }
		.reader-description { padding-top: 80px; }
		.show-details:has(.reader-description) .reader-description { padding-bottom: 200px; }
	}
	@media (max-width: 374px) {
		.project-reader { --reader-margin: 12px; }
	}
</style>
