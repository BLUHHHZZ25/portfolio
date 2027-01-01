# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Portfolio

## Project Overview

Personal portfolio website for **Roger Moore A. Sangol**, Full-Stack Developer. Built with Next.js 16 (App Router), React 19, TypeScript, and TailwindCSS v4.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, TailwindCSS v4, Radix UI, Lucide React
- **Animation:** GSAP + ScrollTrigger for scroll reveals, loaded after the page is idle; the banner route is a CSS animation. Framer Motion (`motion/react`) is only imported by unused components (`gradient-text.tsx`, `generate-text-effect.tsx`).
- **Language:** TypeScript
- **Styling utilities:** clsx, tailwind-merge, class-variance-authority

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout — SEO metadata, theme script, fonts
│   ├── page.tsx            # Composes all sections; wraps them in <GsapReveal>, mounts <ScrollToTop>
│   ├── globals.css         # Global styles + CSS variables (theme tokens, surface/brand-gradient/reveal)
│   ├── data.ts             # ALL portfolio content — edit only this file for content changes
│   ├── structured-data.ts  # schema.org JSON-LD (ProfilePage + Person, WebSite), rendered by page.tsx
│   ├── robots.ts           # generates /robots.txt (MetadataRoute.Robots)
│   ├── sitemap.ts          # generates /sitemap.xml (MetadataRoute.Sitemap)
│   ├── opengraph-image.tsx # 1200×630 OG image via next/og ImageResponse (uses portfolioData)
│   ├── icon.tsx            # 96×96 favicon via next/og ImageResponse (Google wants more than 48px)
│   └── apple-icon.tsx      # 180×180 apple-touch-icon via next/og ImageResponse
│
├── components/             # Atomic design — see "Component layers" below
│   ├── atoms/              # Primitives. Import no other component
│   │   ├── button.tsx, input.tsx, tag.tsx, icon-link.tsx, brand-icons.tsx, status-dot.tsx, logo.tsx
│   │   ├── surface-card.tsx           # Flat bordered card shell (.surface / .surface-hover)
│   │   ├── tech-icon.tsx              # Logo for a technology name, via lib/tech-icons.ts
│   │   ├── fallback-image.tsx         # next/image that swaps to a placeholder if it fails to load (client)
│   │   ├── route-map.tsx              # Banner artwork: SVG street map with a delivery route
│   │   ├── copy-button.tsx, local-time.tsx   # (client)
│   │   ├── look-at-cursor.tsx         # Tilts the profile photo toward the mouse (client)
│   │   ├── gsap-reveal.tsx            # Scroll-reveal wrapper; animates [data-reveal] descendants (client)
│   │   └── badge.tsx, card.tsx, separator.tsx, generate-text-effect.tsx, gradient-text.tsx, particles.tsx   # UNUSED
│   │
│   ├── molecules/          # Small prop-driven compositions of atoms. No portfolioData
│   │   ├── readme-panel.tsx           # Bordered panel with the "owner / README.md" title bar
│   │   ├── section-heading.tsx        # README-style h2: title over a rule, permalink on hover
│   │   ├── code-card.tsx              # Prints a plain object as highlighted TypeScript, with copy button
│   │   ├── timeline-item.tsx          # One experience / education entry (date rail + details)
│   │   ├── project-card.tsx           # Project card; `featured` = wide layout
│   │   ├── skill-pill.tsx, stat.tsx, contact-card.tsx, form-field.tsx
│   │   ├── contribution-graph.tsx     # GitHub-style heatmap with hover + keyboard readout (client)
│   │   ├── theme-toggle.tsx, scroll-to-top.tsx   # (client)
│   │   └── profile-card.tsx           # UNUSED (replaced by organisms/profile-sidebar.tsx)
│   │
│   └── organisms/          # Page sections. The only components that read portfolioData
│       ├── navbar.tsx          # Sticky bar with scroll-spy + mobile menu (client)
│       ├── profile-sidebar.tsx # Photo, name (the page's h1), CTAs, contact details. Sticky on lg+
│       ├── about.tsx           # Banner, code card, bio
│       ├── experience.tsx      # Work experience AND education
│       ├── skills.tsx, projects.tsx
│       ├── activity.tsx        # GitHub stats + contribution graph (async server component)
│       ├── contact.tsx         # Form, contact details, Calendly widget (client)
│       ├── contact-form.tsx    # Form state + Formspree submit / mailto fallback (client)
│       └── footer.tsx
│
├── public/
│   ├── svgs/
│   │   └── index.ts        # All Devicon SVG URLs (centralized)
│   └── images/
│       └── index.ts        # All image URLs (centralized)
│
└── lib/
    ├── utils.ts            # cn() utility (clsx + tailwind-merge)
    ├── site.ts             # siteUrl, the canonical origin
    ├── nav-links.ts        # In-page nav links; each id must match a section id
    ├── github.ts           # Fetches + summarizes the public contribution calendar
    ├── tech-icons.ts       # Technology name -> logo URL
    └── logo.ts             # Logo shape and icon colors — single source shared by logo.tsx AND the next/og routes
```

## Component layers (atomic design)

Imports only point downward: `app → organisms → molecules → atoms → lib / public`. ESLint enforces this (`import/no-restricted-paths` in `eslint.config.mjs`), so a wrong-way import fails `npm run lint`.

- **Atom** — imports no other component. If it needs one, it's a molecule.
- **Molecule** — composes atoms and gets all content through props; never imports `app/data.ts`.
- **Organism** — a page section; reads `portfolioData` and passes it down.
- `app/page.tsx` is the page level. There is no `templates/` layer because there is only one page.
- Import files directly (`@/components/atoms/button`). Don't add `index.ts` barrels: they mix client and server components in one module.

## Key Conventions

- **All content lives in `app/data.ts`** — experience, skills, education, bio, projects, and social links all live in the single `portfolioData` export. Never hardcode content in components. The SEO files (`layout.tsx`, `opengraph-image.tsx`) also read from `portfolioData`, so content edits propagate to metadata/JSON-LD automatically.
- **`CONTENTS.md` is the human-readable source of truth for that content** — a mirror of `portfolioData` (profile, bio, experience, education, skills, projects, socials). When a content detail is wrong, fix `CONTENTS.md` first, then update `app/data.ts` (and any SEO metadata in `app/layout.tsx`) to match. Note: it reflects the site's own data only — not reconciled against LinkedIn, which blocks automated fetching (HTTP 999).
- **All image and SVG URLs live in `public/svgs/index.ts` and `public/images/index.ts`** — import `svgs` or `images` from there instead of hardcoding URLs in components. Project screenshots are self-hosted in `public/images/projects/`. Leave a project's `image` out to show its tech logos instead, and give every image an `imageAlt` that describes what it shows.
- **Theme system** — dark/light mode is class-based (`.dark` / `.light` on `<html>`), set before first paint by the inline script in `layout.tsx`, toggled by `<ThemeToggle>`, persisted in `localStorage`, with `prefers-color-scheme` as the fallback. **Use theme tokens, not hardcoded colors** (`bg-muted`, `text-muted-foreground`, `border-border`, or `var(--graph-2)` in SVG): the tokens in `globals.css` swap per theme, so components need no JS to be theme-aware. Dark values are defined once as `--dark-*` in `:root`; a new token must be mapped in both the `.dark` and `:root:not(.light)` blocks. The `dark:` variant follows the class too.
- **Visual style: a GitHub-profile layout, kept flat.** Neutral surfaces, 1px `--border` hairlines, no shadows, blur, glass, or gradients. `--primary` (blue) is the only accent; the logo is one flat color too (`currentColor`), so don't put it in a gradient or a rounded chip. `--brand-gradient` is a leftover that only unused components reference. Filled buttons use `--primary-solid`, because the lighter dark-mode `--primary` fails contrast under white text. Radii: panel `rounded-xl`, cards `rounded-lg`, controls `rounded-md`.
- **Type:** DM Sans for everything; JetBrains Mono (`font-mono`) only for code-like text: the handle, README path, dates, and the code card.
- **Shared label rail:** experience, education, and tech stack all use `sm:grid-cols-[148px_minmax(0,1fr)]`, so labels line up down the page. Reuse it for new labelled rows.
- **Section chrome is shared too:** start each section with `<SectionHeading anchor title description>`, where `anchor` is the section's id. `<GsapReveal>` in `page.tsx` wraps the README panel and uses GSAP `ScrollTrigger.batch` to fade in every descendant marked `data-reveal`. To make a new element reveal on scroll, add `data-reveal` to it — no per-component JS.
- **GitHub activity is real data, never hardcoded.** `getContributions()` reads the public calendar page on GitHub (the API needs a token for it), so `/` is ISR and revalidates every six hours. It returns `null` on any failure and `activity.tsx` then shows a link to the profile instead. If the graph disappears in production, GitHub's markup probably changed: fix `parseContributions()`.
- **Heatmap colors** (`--graph-0..4`) are a one-hue ramp checked for contrast and even steps in each theme. Don't swap in arbitrary blues.
- **Animation conventions:** `gsap-reveal.tsx` is the only file that uses GSAP, and it loads it with `import()` once the page is idle. Don't import `gsap` at the top of a file: that puts about 45 KB back into the initial load. Reveals only ever hide elements that are still below the screen, because hiding visible content makes it flash. Tweens are gated on `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`, and CSS animations in `globals.css` each have a `prefers-reduced-motion` override.
- **The profile photo turns toward the mouse** through `look-at-cursor.tsx`: one CSS transform on the whole photo, off for touch and reduced motion. It relies on the circle's `--primary-solid` background matching the photo's background, so the photo's edges can't be seen.
- Use `cn()` from `lib/utils.ts` for conditional class merging. Order matters: put `text-<size>` **before** `leading-*`, because tailwind-merge drops a `leading-*` that comes before a font size.

## Section Order (page.tsx)

1. `<Navbar />` — sticky top bar.
2. `<main>` is a two-column grid from `lg` up: `<ProfileSidebar />` (sticky) beside a `<ReadmePanel>` holding `<About />`, `<Experience />`, `<Skills />`, `<Projects />`, `<Activity />`, `<Contact />`. Below `lg` the sidebar stacks on top. The panel is wrapped in one `<GsapReveal>`.
3. `<Footer />` — sits **outside** `<main>` (the body is a flex column so the footer stays at the bottom).
4. `<ScrollToTop />` — floating back-to-top button, fixed position.

## Navbar Links

About · Experience · Skills · Projects · Activity · Contact

## SEO & Metadata

SEO is handled entirely through Next.js App Router file conventions — there is no `next-sitemap` or third-party SEO lib.

- **Canonical site URL is `https://www.murrzzz.xyz`**, defined once as `siteUrl` in `lib/site.ts`.
- **Search title, description and site name live in `portfolioData.seo`.** Keep the title at 60 characters or fewer and the description under about 160, so Google doesn't cut them off.
- **Update `portfolioData.updatedAt` when site content changes.** It feeds the sitemap's `lastmod` and the `dateModified` in the structured data. Never use the build time: Google stops trusting dates that don't match real edits.
- `layout.tsx` exports the `metadata` object (title template, description, `openGraph`, `twitter`, `robots`, `alternates.canonical`). `structured-data.ts` builds one JSON-LD graph from `portfolioData`: a `ProfilePage` whose `mainEntity` is the `Person`, plus the `WebSite` that gives Google the site name. Only include facts that are visible on the page.
- `opengraph-image.tsx`, `icon.tsx`, `apple-icon.tsx` generate images at request/build time via `next/og`'s `ImageResponse` — they are **React components rendered to PNG**, not static image files. Use inline styles only, no DOM/browser APIs. `opengraph-image.tsx` reads the profile photo from `public/` at build time. The photo's flat background is `--primary-solid` (`#2563eb`) baked into `portrait.jpg`, so re-export it if that token changes. They draw the block "R" from `LOGO_PATH` in `lib/logo.ts`, the same path `components/atoms/logo.tsx` uses, so the mark is identical in the favicon, apple-icon, OG image and navbar. Edit the shape in `lib/logo.ts`, never in one route. The name beside it is `portfolioData.shortName`.
- `robots.ts` and `sitemap.ts` return `MetadataRoute.Robots` / `MetadataRoute.Sitemap` and are served at `/robots.txt` and `/sitemap.xml`.

## Commands

```bash
npm run dev        # Start dev server at http://localhost:3000
npm run build      # Production build
npm run start      # Start production server
npm run lint       # ESLint; fails on warnings too
npm run lint:fix   # ESLint with auto-fix (import order, type imports, self-closing tags)
npm run typecheck  # tsc --noEmit
```

## CI

- `.github/workflows/ci.yml` runs `lint` and `typecheck` in parallel on every PR and on pushes to `main`. Vercel's own check covers the production build.
- `.github/dependabot.yml` is security-only: vulnerable packages get one grouped PR, and routine version bumps are off (`open-pull-requests-limit: 0`). Alerts and security updates are switched on in the GitHub repo settings, not in this file.

## Notes

- Single-page portfolio — no routing beyond `/`.
- No backend, database, or API routes.
- Deployment target: Vercel. Uses `@vercel/speed-insights/next` mounted in `app/page.tsx`.
- `next.config.ts` whitelists three hosts for `next/image`: `cdn.jsdelivr.net` (Devicons), `images.unsplash.com`, and `fmblbxbwvaemmzhuiwou.supabase.co` (resume PDF + project/profile images). AVIF/WebP formats enabled — if you add a new remote image host, add it to `remotePatterns`.
- **`dangerouslyAllowSVG: true` is required and intentional** — every tech/brand logo (Devicon, plus self-hosted marks in `public/brand/`) is an SVG, and `next/image` returns **400 for SVGs** without it (this silently broke the Skills logos before it was added). It's safe because all SVG sources are trusted; the accompanying `contentSecurityPolicy` sandboxes served files. Don't remove it, and only add SVGs from sources you trust.
- **`public/brand/`** holds self-hosted brand SVGs (WordPress, Elementor) for marks not in Devicon. Duda has no official SVG anywhere standard — `public/brand/duda.svg` is a wide wordmark, so it isn't in `lib/tech-icons.ts`.
- `public/svgs/index.ts` and `public/images/index.ts` are TypeScript modules imported by components, not static assets served by Next.js.
- Fonts: DM Sans and JetBrains Mono are loaded via `next/font/google` in `app/layout.tsx` and exposed as `--font-dm-sans` / `--font-jetbrains-mono`. Do NOT re-introduce `@import url('...fonts.googleapis.com...')` inside inline `<style>` tags — they are render-blocking and duplicate the font load.

## Performance gotchas (learned the hard way)

- **Keep the contribution graph's cells out of React's way.** It draws one SVG path per color inside a memoized `Heatmap`, and finds the hovered day from pointer coordinates. One element per day doubled the page's DOM and re-rendered 370 cells on every mouse move.
- **Never pass `unoptimized` to `next/image`** (lint error) in projects/skills/profile cards unless there's a specific reason — it bypasses AVIF/WebP conversion, sizing, and caching and is the main way this site has regressed in the past.
- **Only use `"use client"` when a component actually has client state/effects.** Everything is a server component unless marked `(client)` in the project structure above; keep it that way.
