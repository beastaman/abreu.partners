<script lang="ts">
	import '../app.css';
	import type { LayoutProps } from './$types';
	import Nav from '$lib/components/Nav.svelte';

	let { data, children }: LayoutProps = $props();
</script>


<Nav />
<main>
	{@render children()}
</main>