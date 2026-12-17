<script lang="ts">
	import { page } from '$app/state';
	import BrandWordmark from './BrandWordmark.svelte';
	let { light = false, minimal = false }: { light?: boolean; minimal?: boolean } =
		$props();
</script>

{#if minimal}
	<header class="minimal-header">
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
			href={link.href}>{link.label}</a
		>
	{/each}
</header>
{/if}

<style>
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
	@media (max-width: 599px) {
		.minimal-header nav { width: 180px; }
	}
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
</style>
