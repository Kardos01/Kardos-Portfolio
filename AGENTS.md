# Kardos Portfolio

Static single-page portfolio for Kardos Abdalla Ahmed. React 18 + TypeScript + Vite + TailwindCSS 3,
with a lazy-loaded three.js hero model. No backend. Hosted on GitHub Pages (`gh-pages` branch).

## Commands (npm)

```bash
npm run dev        # local dev server
npm run build      # typecheck + production build (+ dist/404.html)
npm run preview    # serve the production build
npm run deploy     # build and publish dist/ to the gh-pages branch
```

## Structure

```
client/
├── App.tsx              # entry: renders Index, or NotFound for any other path
├── data/                # ALL portfolio content (edit these to update the site)
├── pages/               # Index.tsx (composes sections), NotFound.tsx
├── components/
│   ├── Section.tsx      # section wrapper: heading, reveal-on-scroll, nav anchor
│   ├── layout/          # Navbar, Footer, Background, ScrollProgress, CustomCursor
│   ├── sections/        # Hero, About, Skills, Experience, Projects, Education, Contact
│   └── hero/            # 3D canvas (lazy-loaded)
├── hooks/               # useScrollSpy, useReveal, useTypewriter, useMediaQuery
├── global.css           # Tailwind + base styles
└── styles/portfolio.css # effects: glass cards, animations, cursor, reduced-motion
public/                  # CV PDF, 3D model, favicon (add CNAME here for a custom domain)
```

## Conventions

- Content lives in `client/data/*`; components only render it.
- Projects: set `githubUrl` / `liveUrl` only for public links — otherwise a "Code available on request" badge shows.
- Use `import.meta.env.BASE_URL` for any asset/link path — never hard-code `/Kardos-Portfolio/`.
- Respect `prefers-reduced-motion` and keep touch devices free of mouse-only effects.

## Custom domain

1. In `.env` set `VITE_BASE_PATH=/` and `VITE_SITE_URL=https://<domain>/`.
2. Create `public/CNAME` containing the bare domain (e.g. `kardos.dev`).
3. `npm run deploy`, then set the domain in GitHub → Settings → Pages and enable "Enforce HTTPS".
