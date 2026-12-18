<script lang="ts">
	import { onMount, tick } from 'svelte';
	import Header from './Header.svelte';
	import BrandWordmark from './BrandWordmark.svelte';
	let slide = $state(0);
	let track: HTMLDivElement;
	let gallery: HTMLElement;
	let menu = $state(false);
	let autoplayPaused = $state(false);
	let isTablet = $state(false);
	let { embedded = false }: { embedded?: boolean } = $props();
	type FeatureSlide = { src: string; title: string; number: string; light: boolean; inset: boolean; href?: string; offsetX?: number; offsetY?: number; widthDelta?: number; heightDelta?: number };
	const slides: FeatureSlide[] = [
		{
			src: '/assets/2888-486-img203GrandeAllee1.png',
			title: 'C&M',
			number: '03/12',
			light: true,
			inset: false
		},
		{
			src: '/assets/2888-291-imgFacadeAvantCopy1.png',
			title: 'Project Sainte-Chose',
			number: '07/10',
			light: true,
			inset: false
		},
		{
			src: '/assets/2888-347-img185GrandeAllee1.png',
			title: 'Résidence XYZ',
			number: '02/06',
			light: true,
			inset: false
		},
		{
			src: '/assets/2888-394-imgScreenshot20251203At85247Am1.png',
			title: 'Domaine Zzzz',
			number: '07/11',
			light: false,
			inset: true
		},
		{
			src: '/assets/2919-686-imgScreenshot20250710At0851201.png',
			title: 'Maison Casa Home',
			number: '11/14',
			light: true,
			inset: false
		},
		{
			src: '/assets/2888-441-brick.png',
			title: 'Project Sainte-Chose',
			number: '04/10',
			light: true,
			inset: false
		}
	];
	const tabletSlides: FeatureSlide[] = [
		{ src: '/assets/tablet-feature-skylight.png', title: 'MDV', number: '01/03', light: false, inset: false, href: '/projet/mdv', offsetY: -1.5, heightDelta: 1.5 },
		{ src: '/assets/tablet-feature-timber.png', title: 'KURAMA', number: '02/03', light: true, inset: false, href: '/projet/index-kurama-9', offsetX: -1.5, widthDelta: 1.5, heightDelta: 1.5 },
		{ src: '/assets/tablet-feature-dining.png', title: 'KURAMA', number: '03/03', light: false, inset: false, href: '/projet/index-kurama-9', offsetX: -1.5, offsetY: -1.5, widthDelta: 3, heightDelta: 1.5 }
	];
	const activeSlides = $derived(isTablet ? tabletSlides : slides);
	const current = $derived(activeSlides[slide] ?? activeSlides[0]);
	onMount(() => {
		const media = window.matchMedia('(min-width: 600px) and (max-width: 1199px) and (min-height: 600px), (min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse)');
		const update = () => {
			isTablet = media.matches;
			slide = 0;
			void tick().then(() => showSlide(0));
		};
		update();
		media.addEventListener('change', update);
		return () => media.removeEventListener('change', update);
	});
	$effect(() => {
		if (!embedded || autoplayPaused) return;
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const timer = setInterval(() => {
			if (document.hidden || reducedMotion.matches || menu) return;
			showSlide((slide + 1) % activeSlides.length);
		}, 2800);
		return () => clearInterval(timer);
	});
	onMount(() => {
		if (!embedded) return;
		let lastAdvance = 0;
		let amount = 0;
		let lastWheel = 0;
		const wheel = (event: WheelEvent) => {
			if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
			event.preventDefault();
			if (gallery.getBoundingClientRect().top > 2) return;
			const now = performance.now();
			if (now - lastWheel > 180) amount = 0;
			lastWheel = now;
			if (now - lastAdvance < 700) return;
			const delta =
				event.deltaY *
				(event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? gallery.clientHeight : 1);
			if (Math.sign(delta) !== Math.sign(amount)) amount = 0;
			amount += delta;
			if (Math.abs(amount) < 35) return;
			advance(amount > 0 ? 1 : -1);
			amount = 0;
			lastAdvance = now;
		};
		gallery.addEventListener('wheel', wheel, { passive: false });
		return () => gallery.removeEventListener('wheel', wheel);
	});
	function updateSlide() {
		if (!track.clientWidth) return;
		// Elastic scrolling can briefly report an offset outside the track.
		const next = Math.max(
			0,
			Math.min(activeSlides.length - 1, Math.round(track.scrollLeft / track.clientWidth))
		);
		if (next !== slide) autoplayPaused = true;
		slide = next;
	}
	function advance(n: number) {
		autoplayPaused = true;
		const next = embedded
			? Math.max(0, Math.min(activeSlides.length - 1, slide + n))
			: (slide + n + activeSlides.length) % activeSlides.length;
		showSlide(next);
	}
	function showSlide(index: number) {
		if (!track) return;
		slide = index;
		track.scrollTo({
			left: index * track.clientWidth,
			behavior: 'instant'
		});
	}
	function key(e: KeyboardEvent) {
		if (e.altKey || e.ctrlKey || e.metaKey) return;
		if (
			e.target instanceof HTMLElement &&
			e.target.closest('input, textarea, select, [contenteditable="true"]')
		)
			return;
		if (embedded && Math.abs(gallery.getBoundingClientRect().top) > 2) return;
		if (e.key === 'ArrowRight') {
			e.preventDefault();
			advance(1);
		}
		if (e.key === 'ArrowLeft') {
			e.preventDefault();
			advance(-1);
		}
		if (e.key === 'Escape') menu = false;
	}
</script>

<svelte:window onkeydown={key} />
<svelte:head
	><link rel="preload" as="image" href={activeSlides[(slide + 1) % activeSlides.length].src} /></svelte:head
>
<div class="feature-sequence">
	<section
		bind:this={gallery}
		class="home-feature"
		class:dark-ink={!current.light}
		style:--tablet-feature-ink={current.light ? '#fdfeff' : '#000'}
		aria-label="Projets en vedette"
	>
		<div class="feature-track" bind:this={track} onscroll={updateSlide}>
			{#each activeSlides as item, i}
				<div
					class="feature-panel"
					class:warm-background={i === 3}
					role="group"
					aria-hidden={i !== slide}
					aria-label={`${i + 1} / ${activeSlides.length} — ${item.title}`}
				>
					<img
						class="feature-photo"
						class:inset-photo={item.inset}
						class:stair-photo={i === 0}
						class:facade-photo={i === 1}
						class:room-photo={i === 2 || i === 4}
						class:brick-photo={i === 5}
						src={item.src}
						style:--tablet-image-left={`${item.offsetX ?? 0}px`}
						style:--tablet-image-top={`${item.offsetY ?? 0}px`}
						style:--tablet-image-width-delta={`${item.widthDelta ?? 0}px`}
						style:--tablet-image-height-delta={`${item.heightDelta ?? 0}px`}
						alt={item.title}
						draggable="false"
					/>
				</div>
			{/each}
		</div>
		<div class="feature-standard-header">{#if embedded || menu}<Header light={current.light} />{/if}</div>
		<div class="feature-tablet-header"><Header minimal light={current.light} /></div>
		{#if !embedded && !menu}<a
				class="feature-logo"
				href="/"
				aria-label="Bureau Normal — Accueil"
				><BrandWordmark /></a
			>{/if}
		{#if !embedded}<button
				class="feature-menu"
				onclick={() => (menu = !menu)}
				aria-label={menu ? 'Fermer la navigation' : 'Ouvrir la navigation'}
				aria-expanded={menu}
				><img
					src={current.light ? '/assets/2888-486-imgVector.svg' : '/assets/2888-394-imgVector.svg'}
					alt=""
				/></button
			>{/if}
		<button class="feature-prev" onclick={() => advance(-1)} aria-label="Image précédente"
		></button><button class="feature-next" onclick={() => advance(1)} aria-label="Image suivante"
		></button>
		<div class="feature-caption" aria-live="polite">
			<span>{current.number}</span><a href={`/projet/grande-allee-${slide + 1}`}>{current.title}</a>
		</div>
		<div class="tablet-feature-caption" aria-live="polite"><a href={current.href ?? `/projet/grande-allee-${slide + 1}`}>{current.title}</a></div>
	</section>
</div>

<style>
	.feature-tablet-header, .tablet-feature-caption { display: none; }
	@media (min-width: 600px) and (max-width: 1199px) and (min-height: 600px),
		(min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse) {
		.feature-standard-header, .feature-logo, .feature-menu, .feature-caption { display: none; }
		.feature-tablet-header { display: block; position: absolute; z-index: 10; inset: 0 20px auto; }
		.feature-sequence .feature-track .feature-panel .feature-photo {
			inset: auto;
			left: var(--tablet-image-left);
			top: var(--tablet-image-top);
			width: calc(100% + var(--tablet-image-width-delta));
			height: calc(100% + var(--tablet-image-height-delta));
			object-fit: cover;
			filter: none;
			mix-blend-mode: normal;
		}
		.tablet-feature-caption {
			display: block;
			position: absolute;
			z-index: 5;
			left: 20px;
			bottom: 13.5px;
			color: var(--tablet-feature-ink);
			font-size: 12px;
			font-stretch: 100%;
			font-variation-settings: 'ital' 0, 'wdth' 100;
			line-height: 12px;
		}
	}
</style>
