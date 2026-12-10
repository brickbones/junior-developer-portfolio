# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # dev server on http://localhost:3000
npm run build    # production build; also the type-check and prerender check
npm run lint     # ESLint (flat config, eslint-config-next core-web-vitals + typescript)
npx next typegen # regenerate route types (PageProps / LayoutProps) without a full build
```

There is no test runner. `npm run build` plus `npm run lint` is the verification step.

In the Claude desktop app, start the dev server through the `portfolio` configuration in `.claude/launch.json` rather than running `npm run dev` in a shell.

## Stack

Next.js 16.4 (App Router, `src/` directory), React 19, TypeScript strict, plain CSS. No Tailwind, no CSS modules, no UI library, no backend, no environment variables. The `@/*` import alias maps to `src/*`.

## Next.js specifics in use here

`next.config.ts` turns on `cacheComponents` and `partialPrefetching` together. The consequences that matter when adding routes:

- Every page must produce a static shell at prerender time. Reading request-time data (`params`, `searchParams`, `cookies()`, uncached fetches) outside a `<Suspense>` boundary fails validation unless the route is fully covered by `generateStaticParams`.
- `src/app/projects/[slug]/page.tsx` exports `instant = false` for exactly this reason: it awaits `params` with no Suspense fallback, which is acceptable because all slugs are prerendered. Keep that export and `generateStaticParams` in sync if the route changes.
- Do not add a `runtime` route segment export; Cache Components does not support it.
- `params` is a Promise and must be awaited.
- `PageProps<"/route">` and `LayoutProps<"/route">` are global generated types, not imports. They come from `next dev`, `next build` or `next typegen`, so a new route shows type errors until one of those has run.

The docs for these live in `node_modules/next/dist/docs/01-app/` (see `02-guides/instant-navigation.md` and `03-api-reference/03-file-conventions/02-route-segment-config/`).

## Architecture

The site is a static, content-driven portfolio: home (`/`), `/about`, `/contact` and `/projects/[slug]`.

**Content is data, not markup.** `src/content/site.ts` holds identity (name, role, email, social links) and `src/content/projects.ts` holds the `Project` type and the `projects` array. The home page cards and the project detail page both render from that array, so adding a project means adding one object; `generateStaticParams`, metadata and the "next project" link follow automatically. Page-local copy (the about page's experience, skills and AI tools lists, the home page's approach list) sits in constants at the top of each page file.

**All content is still placeholder.** Names, projects, numbers and the GitHub contribution graph (`GitHubContributions.tsx`, generated from a fixed seed so it renders identically every time) are stand-ins. `BrowserMock.tsx` draws a CSS mock in place of real screenshots, selected by `Project["mock"]`.

**Confidential projects.** A project with `confidential` set, and no `repo` or `demo`, renders as a private project: a note replaces the links, and each `custom` tool entry falls back from `file` (linked into the repo) to `publicVersion` to an "Internal · not shareable" label.

**Server components by default.** Only `ContactForm.tsx` and `CopyEmail.tsx` are client components. The contact form has no backend; it builds a `mailto:` URL.

## Styling

All styles are in `src/app/globals.css`, organised under `/* ---------- Section ---------- */` headers, and applied through global class names (`container`, `section`, `hero`, `card`, `rows`, `grid-2`, `grid-3`, `chip`, `display-hero`, `dek-lg`, `eyebrow` and so on). Reuse these classes before writing new ones.

Design tokens are CSS custom properties on `:root`, derived from an external spec the comments call `arc.design.md` (not in this repo). Fonts are loaded in `layout.tsx` through `next/font/google` and exposed as `--font-*` variables; they are open-source substitutes for the spec's commercial typefaces.

Two token-swapping mechanisms do most of the theming work, and both depend on components using the tokens rather than literal colours:

- **`.inverse`** redefines `--canvas`, `--ink`, `--ink-muted`, `--hairline` and `--block`, so anything inside a black section inverts without its own dark styles. Pages alternate plain and `inverse` sections.
- **`.accent .accent-*`** sets `--accent` per project. The class comes from `accentClass(index)` in `projects.ts`, keyed to the project's position in the array, and is applied on the home card and on the wrapper of the project's own page. Reordering projects changes their colours.

The blue `.band` section is meant to appear once per page.

Breakpoints are 960px and 600px, in the Responsive block at the end of the file.
