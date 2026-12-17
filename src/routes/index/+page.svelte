<script lang="ts">
	import Header from '$lib/Header.svelte';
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
	}
}} />

<div class="index-shell" data-node-id="3725:2268">
	<Header minimal />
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
						style:--selection-offset={`${project.preview.lineOffset}px`}
						onpointerenter={(event) => { if (event.pointerType === 'mouse') hoveredSlug = project.slug; }}
						onpointerleave={() => hoveredSlug = null}
						onfocusin={() => focusedSlug = project.slug}
						onfocusout={() => focusedSlug = null}>
						<td><a href={`/projet/${project.slug}`}>{project.title}</a></td>
						<td>{project.type}</td>
						<td>{project.status}</td>
						<td>{project.year}</td>
					</tr>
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
	.index-shell {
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
		grid-template-columns: minmax(0, 1fr) calc(12.5vw - 4px) calc(12.5vw - 53.2px) 41px;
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
		tr { grid-template-columns: minmax(0, 1fr) 150px 85px 41px; }
	}
	@media (max-width: 599px) {
		.project-preview { display: none; }
		.index-shell { padding-inline: 16px; }
		tr { grid-template-columns: minmax(100px, 1fr) 112px 65px 32px; column-gap: 8px; }
		td { overflow-wrap: anywhere; }
		th:last-child, td:last-child { white-space: nowrap; }
	}
	@media (max-width: 374px) {
		.index-shell { padding-inline: 12px; }
		tr { grid-template-columns: minmax(84px, 1fr) 103px 58px 30px; column-gap: 6px; }
	}
</style>
