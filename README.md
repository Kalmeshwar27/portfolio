# Kalmeshwar Birje — Portfolio

A personal portfolio built with Next.js (App Router) and TypeScript, styled with Tailwind CSS.

The page is organized as a build pipeline — Source (About) → Build (Experience) → Deploy (Projects) → Artifacts (Skills) → Release (Contact) — with a scroll-aware rail nav on the left (desktop) or a progress bar up top (mobile).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

All resume content — profile, experience, projects, skills, education — lives in one place:

```
src/data/content.ts
```

Edit that file to update anything on the site; you shouldn't need to touch the components for text changes.

## Adding your GA4 measurement ID

1. Copy `.env.local.example` to `.env.local`.
2. Set `NEXT_PUBLIC_GA_ID` to your GA4 measurement ID (starts with `G-`).
3. Restart the dev server. Analytics only loads in this file when the env var is set, so it's silently skipped if you leave it blank.

## Resume download

`public/resume.pdf` is served at `/resume.pdf` and linked from the Contact section. Replace that file whenever your resume changes — no code change needed.

## Deploying

The project deploys cleanly to Vercel:

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repo directly at vercel.com/new. Remember to add `NEXT_PUBLIC_GA_ID` under the project's Environment Variables in Vercel if you want analytics in production.

## Design notes

- Palette: deep ink navy background, warm off-white text, a single teal-mint accent (`signal`) used sparingly for active/interactive states.
- Type: Fraunces (serif, display) for headings, IBM Plex Sans for body copy, IBM Plex Mono reserved for the one deliberate "terminal" moment in the hero.
- The hero's build-log animation runs once per page load and respects `prefers-reduced-motion`.
- Tokens live in `tailwind.config.ts` under `theme.extend.colors` (`ink`, `paper`, `signal`) if you want to retheme.
