<script lang="ts">
	import { untrack } from 'svelte';
	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import Header from '$lib/Header.svelte';
	import { projectDescription, mobileProjectDescription, landscapeProjectDescription } from '$lib/mdvProject';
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
			<p class="reader-description desktop-description" data-node-id="3727:1981">{projectDescription}</p>
			<p class="reader-description mobile-description" data-node-id="3771:3955">{mobileProjectDescription}</p>
			<p class="reader-description landscape-description" data-node-id="3797:4443">{landscapeProjectDescription}</p>
		{:else}
			<picture>
				{#if current.tablet}<source media="(min-width: 600px) and (max-width: 1199px) and (min-height: 600px), (min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse)" srcset={current.tablet.src} />{/if}
				{#if current.mobile?.landscapeSrc}<source media="(max-width: 1023px) and (max-height: 599px) and (orientation: landscape)" srcset={current.mobile.landscapeSrc} />{/if}
				{#if current.mobile}<source media="(max-width: 599px)" srcset={current.mobile.src} />{/if}
			<img
				class="reader-image"
				class:is-portrait={current.format === 'portrait'}
				class:drawing={current.format === 'drawing'}
				class:flipped={current.flip}
				class:has-tablet-image={!!current.tablet}
				src={current.src}
				style:--tablet-image-width={`${current.tablet?.width ?? 542}px`}
				style:--tablet-image-ratio={`${current.tablet?.width ?? 542} / ${current.tablet?.height ?? 723}`}
				style:--tablet-image-factor={(current.tablet?.width ?? 542) / (current.tablet?.height ?? 723)}
				style:--tablet-offset-x={`${current.tablet?.offsetX ?? 0}px`}
				style:--tablet-offset-y={`${current.tablet?.offsetY ?? 0}px`}
				style:--mobile-image-ratio={current.mobile ? `${current.mobile.width} / ${current.mobile.height}` : current.format === 'drawing' ? '583 / 606' : current.format === 'portrait' ? '715 / 952' : '4 / 3'}
				style:--mobile-image-factor={current.mobile ? current.mobile.width / current.mobile.height : current.format === 'drawing' ? 583 / 606 : current.format === 'portrait' ? 715 / 952 : 4 / 3}
				style:--mobile-image-trim={`${current.mobile ? 362 - current.mobile.width : 0}px`}
				style:--mobile-offset-x={`${current.mobile?.offsetX ?? 0}px`}
				style:--mobile-offset-y={`${current.mobile?.offsetY ?? 0}px`}
				style:--mobile-object-position={current.mobile?.position ?? 'center'}
				style:--landscape-object-position={current.mobile?.landscapePosition ?? 'center'}
				style:--landscape-image-ratio={current.mobile?.landscapeWidth ? `${current.mobile.landscapeWidth} / ${current.mobile.landscapeHeight}` : current.format === 'drawing' ? '583 / 606' : current.format === 'portrait' ? '715 / 952' : '4 / 3'}
				style:--landscape-image-factor={current.mobile?.landscapeWidth && current.mobile.landscapeHeight ? current.mobile.landscapeWidth / current.mobile.landscapeHeight : current.format === 'drawing' ? 583 / 606 : current.format === 'portrait' ? 715 / 952 : 4 / 3}
				alt={current.format === 'drawing' ? `${data.project.title} — dessin axonométrique` : `${data.project.title} — photographie ${current.imageNumber}`}
				draggable="false"
			/>
			</picture>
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
			<span class="details-symbol" aria-hidden="true"><span class="desktop-details-symbol">{detailsOpen ? '×' : '+'}</span><img class="mobile-details-symbol" src={detailsOpen ? '/assets/mobile-project-close.svg' : '/assets/mobile-project-plus.svg'} alt="" /><img class="tablet-details-symbol" src={detailsOpen ? '/assets/mobile-project-close.svg' : '/assets/tablet-project-plus.svg'} alt="" /></span>
		</button>
		<span class="reader-counter" aria-live="polite" aria-atomic="true" aria-label={`Diapositive ${slide + 1} sur ${data.slides.length}`}>{counter}</span>
	</footer>
</div>

<style>
	.mobile-description, .landscape-description, .mobile-details-symbol, .tablet-details-symbol { display: none; }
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
		pointer-events: none;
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
	@media (max-width: 599px), (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.project-reader { --reader-margin: 20px; }
		.reader-image, .reader-image.is-portrait, .reader-image.drawing,
		.show-details .reader-image, .show-details .reader-image.is-portrait, .show-details .reader-image.drawing {
			left: calc(50% + var(--mobile-offset-x));
			top: calc(50% + var(--mobile-offset-y));
			width: min(calc(100% - 40px - var(--mobile-image-trim)), calc((100svh - 180px) * var(--mobile-image-factor)));
			aspect-ratio: var(--mobile-image-ratio);
			object-position: var(--mobile-object-position);
		}
		.show-details .reader-image, .show-details .reader-image.is-portrait, .show-details .reader-image.drawing {
			width: min(calc(100% - 40px - var(--mobile-image-trim)), calc((100svh - 336px) * var(--mobile-image-factor)));
		}
		.reader-details { bottom: 44.47px; font-size: 12px; line-height: 14.4px; }
		.reader-details p:first-child { line-height: 12px; }
		.reader-footer { bottom: 20.87px; }
		.project-label { min-width: 0; letter-spacing: .12px; text-underline-offset: .28em; text-decoration-thickness: .72px; }
		.details-toggle { gap: 10px; align-items: center; }
		.details-symbol { top: 0; display: grid; place-items: center; width: 9px; height: 12px; }
		.desktop-details-symbol { display: none; }
		.mobile-details-symbol { display: block; }
		.desktop-description { display: none; }
		.mobile-description { display: block; }
		.reader-description { padding: 70px 20px 80px; font-size: 22px; line-height: 1.2; white-space: normal; }
		.show-details:has(.reader-description) .reader-description { padding-bottom: 200px; }
	}
	@media (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.reader-image, .reader-image.is-portrait, .reader-image.drawing,
		.show-details .reader-image, .show-details .reader-image.is-portrait, .show-details .reader-image.drawing {
			left: 50%;
			top: 50%;
			width: min(calc(100% - 40px), calc((100svh - 40px) * var(--landscape-image-factor)));
			aspect-ratio: var(--landscape-image-ratio);
			object-position: var(--landscape-object-position);
		}
		.reader-details { bottom: 56px; }
		.reader-footer { bottom: 18px; }
		.mobile-description { display: none; }
		.landscape-description { display: block; }
		.show-details:has(.reader-description) .reader-description { padding-bottom: 70px; }
	}
	@media (min-width: 600px) and (max-width: 1199px) and (min-height: 600px),
		(min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse) {
		.reader-image.has-tablet-image {
			left: calc(50% + var(--tablet-offset-x));
			top: calc(50% + var(--tablet-offset-y));
			width: min(var(--tablet-image-width), calc(100% - 40px), calc((100svh - 180px) * var(--tablet-image-factor)));
			aspect-ratio: var(--tablet-image-ratio);
		}
		.show-details .reader-image.has-tablet-image { top: calc(50% - 64px); width: min(var(--tablet-image-width), calc(100% - 40px), calc((100svh - 280px) * var(--tablet-image-factor))); }
		.reader-footer { bottom: 17.5px; }
		.project-label { min-width: 0; text-underline-offset: .28em; text-decoration-thickness: .72px; }
		.details-toggle { gap: 9px; align-items: center; }
		.details-symbol { top: 0; display: grid; place-items: center; width: 8px; height: 12px; }
		.desktop-details-symbol { display: none; }
		.tablet-details-symbol { display: block; }
	}
</style>
