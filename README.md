# Muhil Vannan J S — Personal Portfolio

> *"Business. Technology. People. Possibilities."*

A minimal, editorial personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion** — designed for recruiters, hiring managers, and product/marketing teams.

## Project Structure

```text
muhil-portfolio/
├── public/
│   ├── favicon.svg              # MV monogram favicon
│   ├── images/
│   │   ├── profile/             # Hero & About portraits
│   │   ├── events/              # MUN, stage, and auditorium photos
│   │   ├── projects/            # Project covers (replace SVG plates anytime)
│   │   └── certificates/        # Certificate scans (drop files here)
│   └── resume/                  # Place Muhil_Vannan_Resume.pdf here
├── src/
│   ├── data/                    # ← Edit ALL content here
│   │   ├── profile.ts
│   │   ├── interests.ts
│   │   ├── projects.ts
│   │   ├── achievements.ts
│   │   ├── leadership.ts
│   │   ├── certifications.ts
│   │   ├── education.ts
│   │   └── beyond.ts
│   ├── components/              # Reusable UI sections & case-study drawer
│   ├── types.ts                 # TypeScript interfaces for all data
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── HOW_TO_UPDATE.md             # Beginner-friendly editing & Vercel guide
└── vercel.json                  # Ready for one-click Vercel deployment
```

## Quick Start

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # Type-check with TypeScript
npm run build    # Production build into dist/
npm run preview  # Preview the production build locally
```

See [HOW_TO_UPDATE.md](./HOW_TO_UPDATE.md) for instructions on swapping photos, adding your résumé PDF, updating project/certification links, and deploying to Vercel.
