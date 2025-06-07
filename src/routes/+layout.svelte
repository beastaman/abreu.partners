<script lang="ts">
	import '../app.css';
	import type { LayoutProps } from './$types';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from "$lib/components/Footer.svelte";

	let { data, children }: LayoutProps = $props();
</script>


<Nav />
<main>
	{@render children()}
</main>
<Footer />
