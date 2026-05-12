# LightWeb

A lightweight, less-bloat landing page starter. Built with Vite+ and Tailwind CSS v4.

## Prerequisites

This template uses Vite+ (`vp`). Install it first if you don't have it:

```bash
# macOS / Linux
curl -fsSL https://vite.plus | bash

# Windows PowerShell
irm https://vite.plus/ps1 | iex
```

Then open a new terminal and verify:

```bash
vp help
```

> Vite+ manages Node.js and your package manager. If you already have your own setup, run `vp env off` to opt out. See the [Vite+ docs](https://viteplus.dev/guide) for details.

## Features

- **Vite+** — unified toolchain (Vite, Rolldown, Vitest, Oxlint)
- **Tailwind CSS v4** — utility-first styling
- **TypeScript** — strict mode, full type safety
- **Valibot** — schema validation for forms
- **Geist Sans** — premium typography by Vercel
- **Lucide** — clean, consistent icons
- **Scroll reveal** — IntersectionObserver-based entrance animations
- **Responsive** — mobile-first layout with staggered animations
- **Form validation** — real-time per-field blur + submit validation

## Getting Started

Scaffold a new project from this template:

```bash
vp create github:nami2111/light-web --directory my-app
cd my-app
```

Then install and start using your package manager of choice:

```bash
# pnpm
pnpm install
vp dev

# npm
npm install
npx vp dev

# bun
bun install
bunx vp dev
```

Omit `--directory` to use the repo name as the folder name:

```bash
vp create github:nami2111/light-web
cd light-web
pnpm install   # or npm install / bun install
vp dev         # or npx vp dev / bunx vp dev
```

Open [localhost:5173](http://localhost:5173).

## Scripts

| Command      | Description                            |
| ------------ | -------------------------------------- |
| `vp dev`     | Start dev server with HMR              |
| `vp build`   | Type-check and build for production    |
| `vp preview` | Preview the production build           |
| `vp check`   | Lint, format, and type-check all files |

## Project Structure

```
src/
├── components/     # UI components (Navbar, Hero, Features, etc.)
├── layout/         # Layout helpers (Container, Grid, Stack)
├── lib/            # Utilities (validation, icons, scroll reveal)
├── styles/         # Global CSS (main.css with Tailwind + design tokens)
└── main.ts         # App entry point — wiring and rendering
```

## Customization

### Colors

Edit the accent color in `src/styles/main.css`:

```css
@theme {
  --color-accent: #1d4ed8;
}
```

Changing this updates buttons, icons, links, and highlights across the entire site.

### Content

Each component in `src/components/` holds its own data (feature cards, testimonials, etc.). Edit those arrays to swap in your content.

### Sections

Add or remove sections in `src/main.ts`:

```ts
${Navbar()}
${Hero()}
${FeaturesSection()}
${TestimonialsSection()}
${CTASection()}
${ContactSection()}
${Footer()}
```

## Design Tokens

The CSS includes reusable utility classes:

| Class             | Purpose                                        |
| ----------------- | ---------------------------------------------- |
| `.btn-primary`    | Primary CTA button with hover physics          |
| `.btn-ghost`      | Secondary outline button                       |
| `.card`           | Container with diffusion shadow and hover lift |
| `.glass`          | Frosted glass navbar with inner refraction     |
| `.reveal`         | Scroll-triggered fade-in animation             |
| `.reveal-stagger` | Staggered children reveal using `--i`          |

## Deployment

```bash
vp build
```

The output goes to `dist/`. Deploy as a static site to any host (Void, Cloudflare Pages, Netlify, Vercel, etc.).

### Deploy to Void

This project is compatible with [Void](https://void.cloud). To deploy:

```bash
# pnpm
pnpm add -D void
# npm
npm install -D void
# bun
bun add -D void
```

Add `voidPlugin()` to `vite.config.ts`, then:

```bash
npx void init
npx void deploy
# or: pnpm void init && pnpm void deploy
# or: bunx void init && bunx void deploy
```

Your site will be live at `https://<your-slug>.void.app`.

## License

MIT
