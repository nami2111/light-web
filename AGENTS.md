<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` to format, lint, and type-check all files.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.

<!--VITE PLUS END-->

# LightWeb — Agent Guide

## Toolchain

- **Vite+** (`vp`) wraps Vite, Oxlint, Oxfmt, and Vitest. Do NOT use ESLint, Prettier, or standard Vite directly.
- **Format & lint:** `vp check` (uses Oxlint/Oxfmt configured in `vite.config.ts` with `typeAware: true, typeCheck: true`).
- **Build:** `npm run build` = `tsc && vp build`. Type-check runs before bundling.
- **Pre-commit:** `.vite-hooks/pre-commit` runs `vp staged` (formats/lints/type-checks staged files).
- **Package manager:** pnpm (see `pnpm-workspace.yaml` for catalog overrides pinning Vite/Vitest).
- **No test framework** is configured. `vp test` has nothing to run. Do not add test dependencies without asking.

## Architecture

- **Vanilla TypeScript** — no React, Vue, Svelte, or framework. Components are pure functions returning HTML template strings. Interactivity is added via manual post-render initializers (e.g. `initNavbar()`, `initIcons()`, `initScrollReveal()`) called after setting `innerHTML`.
- **Entry:** `src/main.ts` — renders all sections into `#app`, runs initializers, wires form validation.
- **Components** in `src/components/` — each is a `<section>` or major UI block with a corresponding `init*()` function if it has JS behavior.
- **Layout** helpers (`Container`, `Grid`, `Stack`) are thin string-template wrappers.
- **Styles:** Tailwind CSS v4 via `@import "tailwindcss"` (not PostCSS). Design tokens in `@theme` block in `src/styles/main.css`. Custom utility classes (`.btn-primary`, `.glass`, `.card`, `.reveal`, `.reveal-stagger`).
- **Icons:** Lucide via `data-lucide` attribute pattern. `Icon(name, size, className)` helper generates `<i data-lucide="...">` tags. `createIcons()` replaces them at runtime.
- **Form validation:** Valibot with per-field blur + submit validation. Schema defined in `src/main.ts`, validation logic in `src/lib/validation.ts`.
- **Scroll reveal:** IntersectionObserver-based entrance animations via `src/lib/scrollReveal.ts`. Uses `.reveal` and `.reveal-stagger` CSS classes with `--i` custom property for staggered delays.

## Key Conventions

- Components return HTML strings, not DOM nodes. All content is injected via `innerHTML` in one shot.
- After rendering, call all `init*()` functions to attach event listeners, replace icons, and set up observers.
- Use `<i data-lucide="icon-name">` for icons (not inline SVG). Register new icons in `src/lib/icons.ts`.
- Tailwind v4 syntax: `@import "tailwindcss"`, `@theme` for tokens, no `tailwind.config.*` file.
- CSS utilities in `main.css` follow `cubic-bezier(0.16, 1, 0.3, 1)` easing for animations.
- Form elements use `[data-error="fieldName"]` for inline error display.

## Design Skill

The `.agents/skills/design-taste-frontend/SKILL.md` file contains detailed UI/UX design taste rules. Load this skill when generating new components or styles.

## Deployment

- Output: `dist/` (static site). Deployable to any static host (Void, Cloudflare Pages, Netlify, Vercel).
- For Void: add `voidPlugin()` to `vite.config.ts`, run `npx void init && npx void deploy`.
