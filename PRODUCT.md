# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters evaluating Rajeev Atla’s AI/ML background and engineers or researchers exploring his technical work.

## Product Purpose

A personal portfolio that opens with an automatic overview and lets visitors use natural-language prompts to explore and revise views of Rajeev’s background.

## Capabilities and Constraints

- The homepage keeps the prompt box, sample prompts, and direct links to the blog and other sites available. Sample prompts run immediately and revise the current view.
- The automatic overview uses a cached Groq result when available. On a return visit, the site shows the overview and automatically uses the saved conversation on the next submission. Visitors can clear their conversation.
- Views use prebuilt Svelte components and can include source links, expandable details, and filterable cards.
- GitHub Pages serves the static frontend. A separate serverless endpoint calls GPT-OSS 120B on Groq using a private key. Vercel is the planned endpoint host.
- The rewrite preserves the current portfolio information and introduces a new visual identity. Each successful generation varies the palette within legibility and visual continuity bounds.

## Evidence on Hand

The current homepage includes Rajeev’s bio, education, skills, and external links. The launch corpus also includes résumé and project facts supplied by Rajeev, plus selected GitHub repositories and blog posts. The specific additions are open.
