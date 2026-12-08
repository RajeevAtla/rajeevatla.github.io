<script lang="ts">
	import { siteConfig } from "../config/site";
	import { education } from "../data/education";
	import type { PortfolioView } from "../data/portfolio-view";
	import { projects } from "../data/projects";
	import { skills } from "../data/skills";

	let { view }: { view: PortfolioView } = $props();
	let category = $state("");
	let visibleSkills = $derived(skills.filter((group) => !category || category === group.title));
</script>

{#each view.blocks as block (block)}
	{#if block === "profile"}
		<section class="portfolio-section profile">
			<h2>From research ideas to production ML systems.</h2>
			<p>Rajeev Atla is an AI/ML engineer {siteConfig.description}.</p>
		</section>
	{:else if block === "education"}
		<section class="portfolio-section">
			<h2>Education</h2>
			<p>{education.school} · {education.description}</p>
			{#each education.degrees as degree (degree.id)}
				<details>
					<summary><span>{degree.title}</span><small>{degree.dates}</small></summary>
					<p>{degree.description}</p>
				</details>
			{/each}
		</section>
	{:else if block === "skills"}
		<section class="portfolio-section">
			<h2>Technical toolkit</h2>
			<label class="skill-filter">
				<span>Filter by area</span>
				<select bind:value={category}>
					<option value="">All areas</option>
					{#each skills as group (group.title)}
						<option value={group.title}>{group.title}</option>
					{/each}
				</select>
			</label>
			<div class="skill-groups">
				{#each visibleSkills as group (group.title)}
					<article>
						<h3>{group.title}</h3>
						<p>{group.skills.join(", ")}</p>
					</article>
				{/each}
			</div>
		</section>
	{:else if block === "projects"}
		<section class="portfolio-section">
			<h2>Projects</h2>
			{#each projects as project (project.id)}
				<article class="project-entry">
					<h3>{project.title}</h3>
					<p>{project.description}</p>
					<ul class="source-links">
						{#each project.links as link (link.url)}
							<li><a href={link.url}>{link.label}</a></li>
						{/each}
					</ul>
				</article>
			{/each}
		</section>
	{:else if block === "contact"}
		<section class="portfolio-section">
			<h2>Contact and sources</h2>
			<p><a href="mailto:{siteConfig.email}">{siteConfig.email}</a></p>
			<ul class="source-links">
				{#each siteConfig.socials as social (social.href)}
					<li><a href={social.href}>{social.title}</a></li>
				{/each}
			</ul>
		</section>
	{/if}
{/each}
