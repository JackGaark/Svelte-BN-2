<script lang="ts">
	import OverviewFooter from './OverviewFooter.svelte';
	let { indexDesign = false, contacts = true }: { indexDesign?: boolean; contacts?: boolean } = $props();
</script>

<OverviewFooter {indexDesign} {contacts} />
