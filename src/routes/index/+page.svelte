<script lang="ts">
	import Header from '$lib/Header.svelte';
	import MobileIndexPreview from '$lib/MobileIndexPreview.svelte';
	import { indexProjects } from '$lib/indexProjects';
	import type { SortDirection } from '$lib/projectSort';

	type SortKey = 'title' | 'type' | 'status' | 'year';
	const columns: { key: SortKey; label: string }[] = [
		{ key: 'title', label: 'Projet' },
		{ key: 'type', label: 'Type' },
		{ key: 'status', label: 'Statut' },
		{ key: 'year', label: 'Date' }
	];
	let sortKey = $state<SortKey | null>(null);
	let sortDirection = $state<SortDirection>('descending');
	let hoveredSlug = $state<string | null>(null);
	let focusedSlug = $state<string | null>(null);
	let expandedSlug = $state<string | null>(null);
	const previewProject = $derived(indexProjects.find((project) => project.slug === (hoveredSlug ?? focusedSlug)));
	const collator = new Intl.Collator('fr', { sensitivity: 'base', numeric: true });
	const sortedProjects = $derived.by(() => {
		const key = sortKey;
		if (!key) return indexProjects;
		return [...indexProjects].sort((a, b) => {
			const comparison = key === 'year' ? a.year - b.year : collator.compare(a[key], b[key]);
			return comparison * (sortDirection === 'ascending' ? 1 : -1);
		});
	});
	function nextDirection(key: SortKey): SortDirection {
		if (sortKey === key) return sortDirection === 'ascending' ? 'descending' : 'ascending';
		return key === 'year' ? 'descending' : 'ascending';
	}
	function changeSort(key: SortKey) {
		expandedSlug = null;
		hoveredSlug = null;
		focusedSlug = null;
		sortDirection = nextDirection(key);
		sortKey = key;
	}
</script>

<svelte:head><title>Index — Bureau Normal</title></svelte:head>
<svelte:window onkeydown={(event) => {
	if (event.key === 'Escape') {
		hoveredSlug = null;
		focusedSlug = null;
		expandedSlug = null;
	}
}} />

<div class="index-shell" data-node-id="3725:2268">
	<Header minimal alignIndexColumns />
	<main id="main">
		<table aria-label="Index des projets">
			<thead>
				<tr>
					{#each columns as column}
						<th scope="col" aria-sort={sortKey === column.key ? sortDirection : 'none'}>
							<button type="button"
								class:sorted={sortKey === column.key || (sortKey === null && column.key === 'year')}
								onclick={() => changeSort(column.key)}
								aria-label={`${column.label} : trier par ordre ${nextDirection(column.key) === 'ascending' ? 'croissant' : 'décroissant'}`}
							>{column.label}</button>
						</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each sortedProjects as project (project.slug)}
					<tr class:selected={previewProject?.slug === project.slug}
						class:mobile-selected={expandedSlug === project.slug}
						style:--selection-offset={`${project.preview.lineOffset}px`}
						onpointerenter={(event) => { if (event.pointerType === 'mouse') hoveredSlug = project.slug; }}
						onpointerleave={() => hoveredSlug = null}
						onfocusin={() => focusedSlug = project.slug}
						onfocusout={() => focusedSlug = null}>
						<td><a class="desktop-project-link" href={`/projet/${project.slug}`}>{project.title}</a><button class="mobile-project-toggle" aria-expanded={expandedSlug === project.slug} aria-controls={`mobile-preview-${project.slug}`} onclick={() => expandedSlug = expandedSlug === project.slug ? null : project.slug}>{project.title}</button></td>
						<td>{#if project.type === 'MULTI-RÉSIDENTIEL'}<span class="full-type">{project.type}</span><span class="short-type">MULTI-RÉS.</span>{:else}{project.type}{/if}</td>
						<td>{project.status}</td>
						<td>{project.year}</td>
					</tr>
					{#if expandedSlug === project.slug}
						<tr class="mobile-expansion" id={`mobile-preview-${project.slug}`}>
							<td colspan="4">
								<picture class="mobile-selection-rule" aria-hidden="true"><source media="(min-width: 600px) and (max-width: 1199px) and (min-height: 600px), (min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse)" srcset="/assets/tablet-index-selection-rule.svg" /><source media="(max-width: 1023px) and (max-height: 599px) and (orientation: landscape)" srcset="/assets/landscape-index-selection-rule.svg" /><img src="/assets/mobile-index-selection-rule.svg" alt="" /></picture>
								<MobileIndexPreview {project} />
							</td>
						</tr>
					{/if}
				{/each}
			</tbody>
		</table>
		{#if previewProject}
			<div class="project-preview"
				style:--preview-width={`${previewProject.preview.width}px`}
				style:--preview-ratio={`${previewProject.preview.width} / ${previewProject.preview.height}`}
				style:--preview-height-factor={previewProject.preview.width / previewProject.preview.height}
				style:--preview-offset-x={`${previewProject.preview.offsetX}px`}
				style:--preview-offset-y={`${previewProject.preview.offsetY}px`}
				data-node-id={previewProject.preview.nodeId}>
				<img src={previewProject.preview.src} alt={previewProject.title} />
			</div>
		{/if}
	</main>
</div>

<style>
	.mobile-project-toggle, .mobile-expansion, .short-type { display: none; }
	.index-shell {
		--index-columns: minmax(0, 1fr) calc(12.5vw - 4px) calc(12.5vw - 53.2px) 41px;
		--index-nav-start: 3;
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
	.index-shell :global(.minimal-header) { line-height: 12px; }
	.index-shell :global(.minimal-header nav) { padding-top: 0; }
	main { padding-top: 16px; }
	table, thead, tbody { display: block; }
	table { border-collapse: collapse; width: 100%; }
	tr {
		display: grid;
		grid-template-columns: var(--index-columns);
	}
	th, td { padding: 0; font-weight: 400; text-align: left; }
	thead tr { height: 40px; line-height: 12px; }
	tbody tr { min-height: 20px; line-height: 20px; }
	tbody tr:first-child { min-height: 16px; line-height: 12px; }
	tbody tr { position: relative; }
	tbody tr.selected::after {
		content: '';
		position: absolute;
		inset: calc(100% + var(--selection-offset)) 0 auto;
		height: 1px;
		background: currentColor;
		pointer-events: none;
	}
	.project-preview {
		position: fixed;
		z-index: 20;
		top: calc(50% + var(--preview-offset-y));
		left: calc(43.75vw + var(--preview-offset-x));
		width: min(var(--preview-width), calc((100dvh - 160px) * var(--preview-height-factor)), calc(100vw - 520px));
		aspect-ratio: var(--preview-ratio);
		transform: translate(-50%, -50%);
		overflow: hidden;
		background: #fff;
		pointer-events: none;
	}
	.project-preview img { width: 100%; height: 100%; object-fit: cover; }
	th:last-child, td:last-child { text-align: right; }
	button { text-transform: inherit; line-height: inherit; }
	button.sorted { text-decoration: underline; text-underline-offset: .4em; text-decoration-thickness: 1px; }
	a { text-underline-offset: .4em; }
	@media (max-width: 1100px) {
		.index-shell { --index-columns: minmax(0, 1fr) 150px 85px 41px; }
	}
	@media (max-width: 599px), (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.project-preview { display: none; }
		.index-shell {
			--index-columns: calc(62.5vw - 23.25px) minmax(0, 1fr) 28px;
			--index-nav-start: 2;
			padding-inline: 20px;
		}
		tr { column-gap: 0; }
		thead tr { height: 40px; }
		tbody tr, tbody tr:first-child { min-height: 17.52px; line-height: 17.52px; }
		th:nth-child(3), td:nth-child(3), .desktop-project-link, .full-type { display: none; }
		.short-type { display: inline; }
		td { white-space: nowrap; }
		th:last-child, td:last-child { white-space: nowrap; }
		.mobile-project-toggle { display: block; text-align: left; }
		.mobile-project-toggle::after { content: ''; position: absolute; inset: 0; }
		tbody tr.selected::after { display: none; }
		.mobile-selected .mobile-project-toggle { text-decoration: none; }
		.mobile-expansion { display: block; position: relative; min-height: 0; line-height: normal; }
		.mobile-expansion td { display: block; width: 100%; }
		.mobile-selection-rule { position: absolute; top: 3px; left: 0; pointer-events: none; z-index: 2; }
		.mobile-selection-rule img { transform: scaleX(calc((100vw - 40px) / 362px)); transform-origin: left; }
		button.sorted { text-underline-offset: .28em; text-decoration-thickness: .72px; }
	}
	@media (max-width: 1023px) and (max-height: 599px) and (orientation: landscape) {
		.index-shell {
			--index-columns: minmax(0, 1fr) calc(16.666667vw - 7px) max(79px, calc(16.666667vw - 49px)) 41px;
			--index-nav-start: 3;
		}
		th:nth-child(3), td:nth-child(3) { display: block; }
		.full-type { display: inline; }
		.short-type { display: none; }
		.mobile-expansion, .mobile-expansion td { height: 0; min-height: 0; }
		.mobile-selection-rule img { transform: scaleX(calc((100vw - 40px) / 830px)); }
		.mobile-selection-rule { top: -17px; }
	}
	@media (min-width: 600px) and (max-width: 1199px) and (min-height: 600px),
		(min-width: 1200px) and (max-width: 1366px) and (min-height: 600px) and (pointer: coarse) {
		.index-shell {
			--index-columns: calc(50vw - 19px) calc(25vw - 9px) minmax(0, 1fr) 41px;
			--index-nav-start: 3;
		}
		tbody tr, tbody tr:first-child { min-height: 17.52px; line-height: 17.52px; }
		td { white-space: nowrap; }
		.desktop-project-link, .project-preview { display: none; }
		.mobile-project-toggle { display: block; text-align: left; }
		.mobile-project-toggle::after { content: ''; position: absolute; inset: 0; }
		tbody tr.selected::after { display: none; }
		.mobile-expansion { display: block; position: relative; min-height: 0; line-height: normal; }
		.mobile-expansion td { display: block; width: 100%; }
		.mobile-selection-rule { position: absolute; top: 0; left: 0; pointer-events: none; z-index: 2; }
		.mobile-selection-rule img { transform: scaleX(calc((100vw - 40px) / 728px)); transform-origin: left; }
		button.sorted { text-underline-offset: .28em; text-decoration-thickness: .72px; }
	}
</style>
