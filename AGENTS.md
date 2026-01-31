# Repository Guidelines

## Project Structure & Module Organization
`app/` contains the Next.js App Router entries (e.g., `app/page.tsx`) and is the entry point for routes. `components/` is reserved for reusable UI pieces, `hooks/` for custom React hooks, `lib/` for helpers or data fetching utilities, `styles/` for Tailwind overrides/global styles, and `public/` for static assets like icons or image presets. Root configs such as `next.config.mjs`, `postcss.config.mjs`, `tsconfig.json`, and `components.json` define build behavior—keep edits there coordinated with any new tooling.

## Build, Test, and Development Commands
- `pnpm install`: bootstrap the repo after cloning or when `pnpm-lock.yaml` changes.
- `pnpm dev`: launches `next dev` on `localhost:3000` with hot reload.
- `pnpm build`: performs `next build`, ensuring production-ready output and TypeScript checking.
- `pnpm start`: serves the compiled app; run only after a successful `pnpm build`.
- `pnpm lint`: runs ESLint over the workspace and should be included in checks before pushing.

## Coding Style & Naming Conventions
TypeScript + React/Next is the stack, so prefer `.tsx` for UI and `.ts` for helpers. Use PascalCase for components (`ButtonPanel`), camelCase for hooks (`useDragState`), and kebab-case for CSS file names under `styles/`. Indent with two spaces, keep JSX props vertically aligned when wrapping, and favor Tailwind/utility classes declared in `className` strings in logical order (`layout` → `spacing` → `visual`). Rely on ESLint to catch issues; if you add editor config, align it with `pnpm lint`.

## Testing Guidelines
No automated tests exist yet; plan to add `*.test.tsx` files in a `__tests__` folder alongside their targets when coverage is introduced. Until then, rely on manual QA via `pnpm dev` and note regressions in pull requests so future tests can target them.

## Commit & Pull Request Guidelines
There is no prior Git history, so establish clarity by using concise, imperative commits—`feat: add mask toolbar`, `fix: correct panel layout`. Always run `pnpm lint` before committing. PR descriptions should summarize key UI/logic changes, link to relevant issues (if any), and include screenshots for visual updates; mention manual steps performed and any outstanding tasks.

## Security & Configuration Tips
Do not commit secrets—use `.env.local` for local overrides and keep environment-specific values in your deployment platform. When adding new external services, document the required env vars in a Markdown file (e.g., `docs/env.md`) so reviewers know what to set.
使用中文进行描述