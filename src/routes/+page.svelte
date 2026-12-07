<script lang="ts">
	import { onMount } from "svelte";
	import "../lib/components/portfolio.css";
	import PortfolioResult from "../lib/components/PortfolioResult.svelte";
	import ThemeToggle from "../lib/components/ThemeToggle.svelte";
	import { siteConfig } from "../lib/config/site";
	import cachedOverview from "../lib/data/cached-overview.json";
	import {
		fallbackOverview,
		generateView,
		historyLimit,
		promptLimit,
		readConversation,
		saveConversation,
		type Conversation,
	} from "../lib/data/portfolio-session";
	import {
		overviewPrompt,
		parsePortfolioView,
		samplePrompts,
		type PortfolioView,
	} from "../lib/data/portfolio-view";

	const endpoint = "https://rajeev-portfolio-api.vercel.app/api/generate";
	const cached = parsePortfolioView(cachedOverview);
	let overview = $state(cached ?? fallbackOverview);
	let view = $state<PortfolioView>(cached ?? fallbackOverview);
	let conversation = $state<Conversation>();
	let input = $state("");
	let status = $state("");
	let pending = $state<AbortController>();
	let palette = $state(0);
	let returning = $state(false);
	let hydrated = $state(false);
	let results: HTMLDivElement;

	onMount(() => {
		conversation = readConversation();
		returning = Boolean(conversation);
		hydrated = true;
		void submit(overviewPrompt, true);
		return () => pending?.abort();
	});

	async function submit(raw: string, automatic = false) {
		const prompt = raw.trim();
		if (!prompt || prompt.length > promptLimit) return;
		if (automatic && cached?.status === "ready") return;
		pending?.abort();
		const request = new AbortController();
		pending = request;
		status = automatic ? "" : "Updating the portfolio…";
		if (!automatic) input = prompt;
		const previous = automatic ? undefined : (conversation?.view ?? overview);
		const prompts = automatic
			? [prompt]
			: [...(conversation?.prompts ?? [overviewPrompt]), prompt].slice(-historyLimit);
		try {
			const next = await generateView(endpoint, prompts, previous, request.signal);
			if (request.signal.aborted) return;
			if (next.status !== "ready") {
				if (!automatic)
					status =
						next.status === "out-of-scope"
							? "Try asking about Rajeev’s work, skills, or education."
							: "The portfolio doesn’t have enough information to answer that yet.";
				return;
			}
			view = next;
			results.scrollTop = 0;
			if (automatic) {
				overview = next;
			} else {
				conversation = { prompts, view: next };
				saveConversation(conversation);
				returning = false;
				palette = (palette + 1 + Math.floor(Math.random() * 3)) % 4;
				if (input === prompt) input = "";
				status = "Portfolio updated.";
			}
		} catch (error) {
			if (!automatic && !request.signal.aborted) {
				status =
					error instanceof Error && error.message.startsWith("Too many requests")
						? error.message
						: "Generation is unavailable right now. Try again shortly.";
			}
		} finally {
			if (pending === request) pending = undefined;
		}
	}

	function clearChat() {
		pending?.abort();
		pending = undefined;
		saveConversation();
		conversation = undefined;
		returning = false;
		input = "";
		view = overview;
		results.scrollTop = 0;
		palette = 0;
		status = "Chat cleared.";
	}
</script>

<div class="portfolio" data-palette={palette}>
	<header class="portfolio-header">
		<h1>Rajeev Atla</h1>
		<nav aria-label="External links">
			{#each siteConfig.socials as social (social.href)}
				<a href={social.href}>{social.title}</a>
			{/each}
			<ThemeToggle />
		</nav>
	</header>

	<!-- svelte-ignore a11y_no_noninteractive_tabindex (The scrollable results need a keyboard focus stop.) -->
	<div
		class="portfolio-results"
		role="region"
		aria-label="Portfolio view"
		aria-busy={Boolean(pending)}
		tabindex="0"
		bind:this={results}
	>
		{#key view}
			<PortfolioResult {view} />
		{/key}
	</div>

	<section class="composer" aria-label="Explore Rajeev’s portfolio">
		<form
			onsubmit={(event) => {
				event.preventDefault();
				void submit(input);
			}}
		>
			<label for="portfolio-prompt">What would you like to know?</label>
			<div class="prompt-row">
				<input
					id="portfolio-prompt"
					placeholder="Ask about my work"
					bind:value={input}
					maxlength={promptLimit}
				/>
				<button class="submit" type="submit" disabled={!hydrated || !input.trim()}
					>Ask</button
				>
			</div>
		</form>
		<div class="examples" aria-label="Example prompts">
			{#each samplePrompts as example (example.label)}
				<button
					type="button"
					disabled={!hydrated}
					onclick={() => void submit(example.prompt)}>{example.label}</button
				>
			{/each}
		</div>
		<div class="conversation-controls">
			<button type="button" disabled={!hydrated} onclick={clearChat}>Clear chat</button>
			{#if returning}<span>Continuing your previous chat</span>{/if}
			<p class="portfolio-status" role="status">{status}</p>
		</div>
	</section>
</div>
