# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All commands run from the `portfolio/` directory.

```bash
npm run dev       # start dev server at http://localhost:5173/portfolio/
npm run build     # production build → dist/
npm run preview   # preview production build locally
npm run lint      # ESLint check
npm run deploy    # build + publish to GitHub Pages
```

## Architecture

### Single content file
**All portfolio data lives in `src/data/content.js`** — the only file that needs editing to update content. It exports named constants consumed by every section component:

| Export | Used by |
|---|---|
| `me` | Hero, About, Contact, Footer |
| `about` | About |
| `education` | Education |
| `experience` | Experience |
| `skillGroups`, `tools` | Skills |
| `projects`, `projectTags` | Projects |

### Theme system
Two themes: **dark** (default) and **light** (`#F7F3EB` warm cream).

- **Variables**: All colors are CSS custom properties defined in `src/index.css`. `:root` holds dark defaults; `[data-theme="light"]` overrides them. Never use hardcoded hex colors in components — always use a `var(--*)` from the list below.
- **State**: `src/context/ThemeContext.jsx` exposes `{ theme, toggleTheme }` via `useTheme()`. The theme is persisted in `localStorage` and applied as `data-theme` on `<html>`.
- **Toggle**: The navbar (desktop) and mobile hamburger menu each have one toggle button. Do not add a second one.

Key CSS variables (both themes define all of these):

| Variable | Purpose |
|---|---|
| `--bg-base` | Page / section background |
| `--bg-alt` | Alternating section background |
| `--bg-card` | Card / panel background |
| `--bg-inner` | Inner nested background (e.g. GPA box) |
| `--border` | Default border color |
| `--text-primary` | Headings and high-contrast text |
| `--text-secondary` | Body / description text |
| `--text-muted` | Subdued labels — avoid for body text on dark cards |
| `--text-accent` | Sky-blue (dark) / deep-blue (light) accent |
| `--text-accent2` | Indigo accent |
| `--text-nav` | Navbar and button text |
| `--text-mono` | Monospace / code-style text |
| `--gradient-from` / `--gradient-to` | Gradient text and decorative elements |
| `--dot-inactive` | Carousel inactive dot |
| `--glow-from` / `--glow-to` | Cursor glow radial gradient |

Utility color classes in `index.css`: `.c-primary`, `.c-secondary`, `.c-muted`, `.c-faint`, `.c-accent`, `.c-accent2`, `.c-light`, `.c-white`, `.c-mono`, `.c-nav`, `.c-success`.

### Image paths
Vite is configured with `base: '/portfolio/'` (for GitHub Pages). All local images must be placed in `public/images/` and referenced as `/portfolio/images/filename.ext` — **not** `/images/filename.ext`.

### Animations
- **Scroll reveal**: Framer Motion `whileInView` with `viewport={{ once: true }}` on section content. `SectionHeading` in `src/components/ui/index.jsx` animates automatically on every section.
- **Hero load**: Framer Motion `animate` (not `whileInView`) with staggered delays via a `rise(delay)` helper defined locally in `Hero.jsx`.
- **Cursor glow**: `CursorGlow` in `src/components/ui/index.jsx` uses `useMotionValue` + `useSpring` + `useMotionTemplate` with `var(--glow-from)` / `var(--glow-to)` so it adapts to the active theme automatically.

### Responsive carousels
`Projects.jsx`, `Skills.jsx`, and `Experience.jsx` each render a CSS grid on desktop and a swipe/touch carousel on mobile (`< 768px`). The breakpoint is detected with a `resize` listener, not a Tailwind class.

### Education / About cards with logos
Both `Education.jsx` and `About.jsx` cards support an optional `logo` field in `content.js`. When present, an `<img>` is rendered instead of the emoji. Logo sizing: 56×56px in Education, 40×40px in About cards.

### Deployment
GitHub Pages deployment uses `gh-pages`. The `homepage` field in `package.json` and `base` in `vite.config.js` must both point to `/portfolio/`.
