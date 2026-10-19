# Maibhish Sheikh: portfolio (v2)

React + TypeScript + Vite. No UI library: the animations, flight path, command palette and
architecture diagrams are written from scratch. Fonts are self-hosted, so the site makes no
third-party requests.

## Run it

```bash
npm install --legacy-peer-deps
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
```

`dist/` is already built and included, so you can upload it as-is to Netlify, Vercel or any static host.

## Everything you will edit lives in `src/data/`

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, email (also the Gmail compose recipient), links, availability text, about copy, résumé file name |
| `projects.ts` | The five projects, their architecture diagrams, **live links** and repo links |
| `journey.ts` | The flight-path stops (education, certificates, build log) |
| `credentials.ts` | Certificate cards (images are in `public/certs/`) |
| `skills.ts` | Stack map and which project uses which tool |

### Adding live links later
Open `src/data/projects.ts` and fill `links.live` for Apriora and WareFlow AI:

```ts
links: { live: 'https://your-apriora-url.com', repo: 'https://github.com/maibishsheikh/apriora' },
```

While `live` is empty the button reads "Live link soon". Check the two new `repo` URLs too: they were
inferred from the folder names you sent.

### Adding a résumé
Drop a PDF into `public/` and set `resume: 'Your-Resume.pdf'` in `profile.ts`. A download button then
appears in the hero, contact section and command palette.

## Deploy to GitHub Pages
1. Push this folder to the `main` branch of your portfolio repo.
2. Settings, Pages, Source: **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push.

The build uses relative asset paths (`base: './'`), so it also works on a custom domain or sub-path.

## Features
- Scroll-driven flight path: a plane flies through education, certificates and projects, one stop at a time (vertical version on phones)
- Section navigation: pill nav with sliding indicator, phone dock, full-screen menu, side waypoint rail, scroll progress bar
- `Ctrl/Cmd + K` command palette to jump to any section or project, or copy the email
- Project explorer with animated architecture diagrams and a stack map linked back to projects
- Light SaaS palette by default (#F8FAFC background, white cards, #0F172A text, #475569 secondary, #2563EB / #6366F1 accents) with an optional slate night theme; the choice is remembered
- Contact form opens a Gmail compose window addressed to you with the visitor's name, email and message filled in (plus a fallback button for other mail apps). Nothing is sent from the page, so no backend is needed
- Respects `prefers-reduced-motion`, keyboard accessible, no horizontal overflow from 360px up

## Changing colors
All colors are tokens at the top of `src/styles/tokens.css` (`:root` is the light theme, `[data-theme='night']` the dark one). Change `--accent` and `--accent-2` to restyle the whole site.
