<script lang="ts">
	import { page } from '$app/state';
	import BrandWordmark from './BrandWordmark.svelte';
	let { light = false, minimal = false, alignIndexColumns = false }: { light?: boolean; minimal?: boolean; alignIndexColumns?: boolean } =
		$props();
</script>

{#if minimal}
	<header class="minimal-header" class:light class:column-aligned={alignIndexColumns}>
		<a class="minimal-brand" href="/" aria-label="Bureau Normal — Accueil"><BrandWordmark /></a>
		<nav aria-label="Navigation principale">
			{#each [{ href: '/index', label: 'Index' }, { href: '/survol', label: 'Survol' }, { href: '/bureau', label: 'Info' }] as link}
				<a class:current={page.url.pathname === link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined} href={link.href}>{link.label}</a>
			{/each}
		</nav>
	</header>
{:else}
<header
	class:light
	class:page-navigation={['/index', '/survol', '/bureau'].includes(page.url.pathname)}
	class="site-header design-grid"
>
	<a
		class="brand"
		href="/"
		aria-label="Bureau Normal — Accueil"
		><BrandWordmark /></a
	>
	{#each [{ href: '/index', label: 'Index' }, { href: '/survol', label: 'Survol' }, { href: '/bureau', label: 'Bureau' }] as link, i}
		<a
			class="nav-link nav-{i}"
			class:active={page.url.pathname === link.href}
			aria-current={page.url.pathname === link.href ? 'page' : undefined}
			href={link.href}>{#if link.label === 'Bureau'}<span class="desktop-nav-label">Bureau</span><span class="mobile-nav-label">Info</span>{:else}{link.label}{/if}</a
		>
	{/each}
</header>
{/if}

<style>
	.mobile-nav-label { display: none; }
	.brand, .minimal-brand { text-decoration: none; }
	.minimal-header {
		display: flex;
		justify-content: space-between;
		align-items: start;
		height: 64px;
		padding-top: 20px;
		line-height: 14px;
	}
	.minimal-header nav {
		display: flex;
		justify-content: space-between;
		width: 202.5px;
		padding-top: .5px;
	}
	.minimal-header a { text-underline-offset: .4em; text-decoration-thickness: 1px; }
	.minimal-header .current { text-decoration-line: underline; }
	@media (max-width: 1199px), (max-width: 1366px) and (pointer: coarse) {
		.site-header.design-grid.page-navigation {
			margin-inline: 20px;
			gap: 8px;
			padding-top: 20px;
			height: 64px;
			grid-template-rows: max-content;
			align-items: baseline;
		}
		.site-header.page-navigation .brand {
			display: flex;
			align-items: baseline;
		}
		.site-header.design-grid.page-navigation .nav-link {
			font-size: 14px;
			font-weight: 400;
			line-height: 1;
			margin-top: 0;
			translate: none;
			text-box-trim: none;
		}
	}

	@media (min-width: 600px) and (min-height: 600px) and (max-width: 1199px),
		(min-width: 1200px) and (max-width: 1366px) and (pointer: coarse) {
		.site-header.design-grid.page-navigation {
			grid-template-columns: repeat(6, minmax(0, 1fr));
			column-gap: 4px;
		}
		.site-header.page-navigation .nav-0 { grid-column: 4; }
		.site-header.page-navigation .nav-1 { grid-column: 5; }
		.site-header.page-navigation .nav-2 { grid-column: 6; }
		@media (orientation: landscape) {
			.site-header.design-grid.page-navigation {
				grid-template-columns: repeat(8, minmax(0, 1fr));
				column-gap: 8px;
			}
			.site-header.page-navigation .nav-0 { grid-column: 6; }
			.site-header.page-navigation .nav-1 { grid-column: 7; }
			.site-header.page-navigation .nav-2 { grid-column: 8; }
		}
	}
	@media (max-width: 599px), (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.site-header.design-grid.page-navigation {
			grid-template-columns: repeat(4, minmax(0, 1fr));
			column-gap: 6px;
		}
		.site-header.page-navigation .nav-0 { grid-column: 2; }
		.site-header.page-navigation .nav-1 { grid-column: 3; }
		.site-header.page-navigation .nav-2 { grid-column: 4; }
	}
	.site-header .nav-link {
		text-underline-offset: 2px;
		text-decoration-thickness: 1px;
		text-decoration-skip-ink: none;
	}
	.site-header .nav-link.active {
		text-decoration-line: underline;
	}

	@media (min-width: 1200px) and (pointer: fine), (min-width: 1367px) {
		.site-header .nav-link {
			font-size: 14px;
			font-weight: 400;
			line-height: normal;
			margin-top: 16px;
			translate: none;
			color: #333;
			text-box-trim: trim-both;
			text-box-edge: cap alphabetic;
		}
		.site-header.light .nav-link {
			color: #e6e6e6;
		}
	}
	@media (max-width: 599px), (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.minimal-header { height: 54px; padding-top: 20px; line-height: 12px; }
		.minimal-header nav {
			display: grid;
			grid-template-columns: 32px minmax(0, 1fr) 25px;
			width: calc(37.5vw - 16.75px);
			padding-top: 0;
			font-size: 12px;
			line-height: 12px;
		}
		.minimal-header nav a:nth-child(2) { justify-self: center; }
		.minimal-header nav a:last-child { justify-self: end; }
		.minimal-header a { text-underline-offset: .28em; text-decoration-thickness: .72px; }
		.site-header.design-grid, .site-header.design-grid.page-navigation {
			--mobile-nav-width: calc(37.5vw - 16.75px);
			grid-template-columns: minmax(0, 1fr) 32px 44px 25px;
			column-gap: max(0px, calc((var(--mobile-nav-width) - 101px) / 2));
			margin-inline: 20px;
			height: 54px;
			padding-top: 20px;
			align-items: start;
		}
		.site-header .brand { grid-column: 1; }
		.site-header .nav-0 { grid-column: 2; }
		.site-header .nav-1 { grid-column: 3; }
		.site-header .nav-2 { grid-column: 4; justify-self: end; }
		.site-header .nav-link, .site-header.page-navigation .nav-link, .site-header.light .nav-link {
			font-size: 12px;
			font-stretch: 100%;
			font-variation-settings: 'ital' 0, 'wdth' 100;
			line-height: 12px;
			margin-top: 0;
			translate: none;
			text-box-trim: none;
			color: #000;
		}
		.desktop-nav-label { display: none; }
		.mobile-nav-label { display: inline; }
	}
	@media (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.minimal-header nav { width: max(120px, calc(16.666667vw - 8px)); }
		.site-header.design-grid, .site-header.design-grid.page-navigation { --mobile-nav-width: max(120px, calc(16.666667vw - 8px)); }
	}
	/* The index table owns these tracks, so its navigation follows every breakpoint. */
	.minimal-header.column-aligned {
		display: grid;
		grid-template-columns: var(--index-columns);
	}
	.column-aligned .minimal-brand { grid-column: 1; }
	.minimal-header.column-aligned nav {
		grid-column: var(--index-nav-start, 3) / -1;
		display: grid;
		grid-template-columns: 32px minmax(0, 1fr) 25px;
		width: auto;
	}
	.column-aligned nav a:nth-child(2) { justify-self: center; }
	.column-aligned nav a:last-child { justify-self: end; }
	@media (min-width: 600px) and (max-width: 1199px) and (min-height: 600px),
		(min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse) {
		.minimal-header {
			height: 54px;
			color: #000;
			text-transform: uppercase;
			line-height: 12px;
			font-size: 12px;
			font-stretch: 100%;
			font-variation-settings: 'ital' 0, 'wdth' 100;
		}
		.minimal-header.light { --brand-color: #fdfeff; color: #fdfeff; }
		.minimal-header nav {
			display: grid;
			grid-template-columns: 32px minmax(0, 1fr) 25px;
			width: calc(25vw - 12px);
			padding-top: 0;
		}
		.minimal-header nav a:nth-child(2) { justify-self: center; }
		.minimal-header nav a:last-child { justify-self: end; }
		.minimal-header a { text-underline-offset: .28em; text-decoration-thickness: .72px; }
		.minimal-header.column-aligned nav { width: auto; }
	}
</style>
