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

`src/data/` contains **only** `content.js` — no other data files exist.

### content.js field reference

**`me`** — personal info shared across sections:
- `cvFile`: path to CV in `/public/` (e.g. `"/portfolio/cv.pdf"`). When set, a Download CV button appears in Hero. Remove or comment out to hide the button.

**`about.cards`** — each card supports:
- `emoji` / `logo`: logo path takes priority over emoji
- `value`: main display text
- `sub` *(optional)*: smaller muted text rendered below `value` (used for long text like Arabic honorifics)

**`education[]`** — each entry supports:
- `highlight: true` → sky-blue card styling
- `gpa` → big gradient stat block
- `points[]` → bullet list (used instead of `gpa`)
- `honors: { icon, text }` → styled accent row below the GPA block (both `icon` and `text` come from data, nothing hardcoded in the component)
- `badge` → small label chip on the card

**`experience[]`** — `color` sets the accent hex for that card.

**`projects[]`** — `tag` must match an entry in `projectTags`. Set `soon: true` to add a "Soon" badge.

### Section order
`App.jsx` renders sections in this order: Hero → About → Education → Experience → Projects → Skills → Contact.

### Theme system
Two themes: **dark** (default) and **light** (`#F7F3EB` warm cream).

- **Variables**: All colors are CSS custom properties in `src/index.css`. `:root` holds dark defaults; `[data-theme="light"]` overrides them. Never use hardcoded hex colors in components — always use a `var(--*)`.
- **State**: `src/context/ThemeContext.jsx` exposes `{ theme, toggleTheme }` via `useTheme()`. Persisted in `localStorage`, applied as `data-theme` on `<html>`.
- **Toggle**: The navbar (desktop) and mobile hamburger menu each have one toggle. Do not add a second one.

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

### Shared UI primitives (`src/components/ui/index.jsx`)
- **`SectionHeading`** — animated heading used at the top of every section. Props: `label` (monospace tag), `title`, `subtitle` (optional). Animates automatically via `whileInView`.
- **`CursorGlow`** — fixed full-screen radial gradient that follows the cursor using `useMotionValue` + `useSpring`. Uses `var(--glow-from)` / `var(--glow-to)` so it adapts to the active theme.
- **`BackToTop`** — fixed button, appears after scrolling 400px.

### Hooks (`src/hooks/index.js`)
- **`useTypingEffect(words, speed, pause)`** — cycles through `words` with a typewriter effect. Used in Hero.
- **`useScrollSpy(sectionIds)`** — `IntersectionObserver`-based active section tracker. Used in Navbar.
- **`useScrollVisibility(threshold)`** — returns `true` when `scrollY > threshold`. Used for show/hide behaviors.

### Image paths
Vite is configured with `base: '/portfolio/'`. All local images must be in `public/images/` and referenced as `/portfolio/images/filename.ext`.

### Responsive carousels
`Projects.jsx`, `Skills.jsx`, and `Experience.jsx` render a CSS grid on desktop and a swipe/touch carousel on mobile (`< 768px`). The breakpoint is detected with a `resize` listener, not a Tailwind class. Inline styles are preferred over Tailwind for component-level styling because Tailwind's purge can drop classes not present at build time.

### Deployment
GitHub Pages via `gh-pages`. Both `homepage` in `package.json` and `base` in `vite.config.js` must point to `/portfolio/`.
