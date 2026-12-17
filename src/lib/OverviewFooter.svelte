<script lang="ts">
	import Footer from './Footer.svelte';
	let { contacts = false, indexDesign = false }: { contacts?: boolean; indexDesign?: boolean } = $props();
</script>

<div class="overview-footer" class:index-design={indexDesign}>
	<Footer {contacts} />
</div>

<style>
	.overview-footer { padding-top: var(--footer-logo-gap); }
</style>
