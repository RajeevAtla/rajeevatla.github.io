export const projects = [
	{
		id: "supercongan",
		title: "SuperconGAN",
		description:
			"I built a PyTorch GAN to generate synthetic tabular data from superconductivity measurements. I released it as a Python package with an API for training the model and sampling new rows.",
		links: [
			{ label: "SuperconGAN source", url: "https://github.com/RajeevAtla/SuperconGAN" },
			{ label: "SuperconGAN on PyPI", url: "https://pypi.org/project/SuperconGAN/" },
		],
	},
	{
		id: "generative-portfolio",
		title: "Prompt-driven portfolio",
		description:
			"This site uses GPT-OSS 120B on Groq to arrange prebuilt Svelte views from portfolio facts. A Vercel function serves the generation API and GitHub Pages hosts the site.",
		links: [
			{
				label: "Portfolio source",
				url: "https://github.com/RajeevAtla/rajeevatla.github.io",
			},
		],
	},
] as const;
