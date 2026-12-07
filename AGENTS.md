# Repository Guidelines

## Project Structure & Module Organization
This repo is a SvelteKit 3 app built on Vite. Source code lives in `src/`, with the app shell in `src/routes/+layout.svelte`, the HTML template in `src/app.html`, shared UI in `src/lib/components/`, and app state in `src/lib/stores/`. Static files are served from `public/`, including fonts in `public/fonts/` and `robots.txt`. SvelteKit configuration lives in the `sveltekit(...)` plugin in `vite.config.ts`. Keep route-level UI in `src/routes/+page.svelte` unless a new component is reusable.

## Build, Test, and Development Commands
- `bun install`: install dependencies.
- `bun run dev`: start the Vite/SvelteKit dev server.
- `bun run build`: create a production build in `build/`.
- `bun run preview`: serve the production build locally.
- `bun run check`: synchronize SvelteKit types and run `svelte-check` against `tsconfig.json`.
- `bun run lint`: run Oxlint with the tsrs type-aware backend on the app and config files.
- `bun run format:check`: check formatting with Oxfmt.
- `bun run format`: apply Oxfmt formatting to the app and config files.

## Coding Style & Naming Conventions
Use TypeScript and Svelte with tab indentation as configured in Oxfmt. Prefer relative imports inside `src/` unless a local alias already exists. Use PascalCase for Svelte components, camelCase for functions and variables, and SvelteKit's `+page.svelte`/`+layout.svelte` routing conventions.

## Testing Guidelines
There is no dedicated unit test suite yet. Run `bun run lint`, `bun run format:check`, and `bun run check` before merging changes. When UI behavior changes, build with `bun run build` and verify the generated output in `build/`. Add targeted tests only if the repo grows a test harness.

## Commit & Pull Request Guidelines
Commit and push completed, verified changes to the current branch by default unless the user asks to keep them local. Stage only files relevant to the task and use a normal push.

Recent history uses short, imperative commit messages such as `fix button` and `update deps`. Keep commits similarly concise and focused. Pull requests should summarize the user-visible change, note any configuration or asset moves, and include screenshots for UI updates when relevant.

## Asset Handling
Place downloadable or browser-served assets under `public/`, not `static/`; SvelteKit's `files.assets` is configured accordingly. Use `$app/paths` helpers for component links to public assets and routes, and root-relative public asset URLs in CSS. The site is hosted at the domain root; verify production asset URLs accordingly.
