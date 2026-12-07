<script lang="ts">
	import { PageSection, siteConfig, skills } from "../lib";
	import { education } from "../lib/data/education";

	const { title, tagline, summary, description, socials } = siteConfig;
</script>

<section class="mx-auto w-full max-w-5xl px-4 py-16">
	<div class="space-y-6">
		<p class="text-s uppercase tracking-eyebrow text-primary">{tagline}</p>
		<h1 class="font-serif text-3xl text-primary [overflow-wrap:anywhere] sm:text-5xl">
			hi, I'm {title.split(" ")[0]}. {summary}
		</h1>
		<p class="max-w-2xl text-base text-base-content leading-relaxed">
			{description}
		</p>
		<div class="flex flex-wrap gap-3">
			{#each socials as social}
				<a
					class="btn btn-outline btn-sm btn-primary min-h-[44px] min-w-[44px]"
					href={social.href}
					target="_blank"
					rel="noopener">{social.title}</a
				>
			{/each}
		</div>
	</div>
</section>

<PageSection eyebrow="Education" title={education.school} description={education.description}>
	<ul class="space-y-4 text-sm text-base-content">
		{#each education.degrees as degree (degree.id)}
			<li class="rounded-xl border border-base-200 bg-base-100 p-4">
				<p class="text-s uppercase tracking-caps text-primary">{degree.dates}</p>
				<p class="font-semibold text-base-content">{degree.title}</p>
				<p class="mt-2">{degree.description}</p>
			</li>
		{/each}
	</ul>
</PageSection>

<PageSection
	eyebrow="Toolkit"
	title="Skills at a glance"
	description="The languages, frameworks, and cloud platforms I reach for when building ML solutions."
>
	<div class="grid gap-4 md:grid-cols-3">
		{#each skills as category}
			<div class="space-y-3 rounded-xl border border-base-200 bg-base-100 p-4">
				<p class="text-xs uppercase tracking-caps text-primary">{category.title}</p>
				<ul class="space-y-2 text-sm text-base-content">
					{#each category.skills as skill}
						<li>{skill}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</PageSection>
