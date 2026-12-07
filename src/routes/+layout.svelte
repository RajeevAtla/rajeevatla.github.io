<script lang="ts">
	import "../app.css";
	import { siteConfig } from "../lib/config/site";
	import favicon from "../lib/assets/favicon.png";

	let { children } = $props();
</script>

<svelte:head>
	<title>{siteConfig.title} | {siteConfig.tagline}</title>
	<meta name="description" content={siteConfig.description} />
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	{@render children()}
</main>
