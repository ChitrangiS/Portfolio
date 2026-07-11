# Chitrangi Samal — Portfolio

A production-ready personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion. Content is sourced directly from the attached resume — no fabricated experience, metrics, or credentials.

## Suggested repository name

```
chitrangi-samal-portfolio
```

## Tech stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Space Grotesk (display), Inter (body), JetBrains Mono (data/labels)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build:

```bash
npm run build
npm start
```

## Project structure

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout, fonts, SEO metadata
│   ├── page.tsx          # Composes all sections
│   └── globals.css       # Design tokens & base styles
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Achievements.tsx
│   ├── Certifications.tsx
│   ├── GithubStats.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── lib/
│   ├── data.ts           # All resume-derived content, in one place
│   └── types.ts          # Shared TypeScript interfaces
├── public/
│   └── resume/
│       └── Chitrangi_Samal_Resume.pdf
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── postcss.config.js
```

## Editing content

All text content (name, projects, skills, achievements, certifications, education) lives in a single file: **`lib/data.ts`**. To update the site, edit that file — no need to touch component markup.

## GitHub stats section

The GitHub section pulls live, public data from:

- `github-readme-stats.vercel.app` (stats + top languages)
- `streak-stats.demolab.com` (contribution streak)
- `ghchart.rshah.org` (contribution graph)

These are free public services keyed off the GitHub username set in `lib/data.ts` (`githubUsername`). No API key or backend is required.

## Design system

- **Palette:** near-black base (`#08080C`) with indigo/purple accents (`#6C6CF5`, `#9A6CF7`)
- **Typography:** Space Grotesk for headings, Inter for body copy, JetBrains Mono for labels and data
- **Motion:** scroll-triggered fade-up reveals, respects `prefers-reduced-motion`

## Deployment

The project deploys cleanly to Vercel:

```bash
vercel deploy
```

No environment variables are required for the base site.
# Portfolio-Chitrangi-
