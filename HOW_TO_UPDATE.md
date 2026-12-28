# How to Update Your Portfolio

Everything on this website is organized so you can make changes without touching layout or styling code. All text, projects, links, achievements, certifications, and education details live inside **`src/data/`**. All photos, certificates, project visuals, and your résumé PDF live inside **`public/`**.

---

## Quick File Map

| What you want to change | File to edit |
| --- | --- |
| Name, bio, headline, email, LinkedIn, hero/about photos, résumé toggle | [`src/data/profile.ts`](./src/data/profile.ts) |
| 5 Areas of Interest cards & linked projects | [`src/data/interests.ts`](./src/data/interests.ts) |
| All 8 Projects (summaries, case studies, Notion/GitHub/Deck links, covers) | [`src/data/projects.ts`](./src/data/projects.ts) |
| Achievements, recognition list & stage photos | [`src/data/achievements.ts`](./src/data/achievements.ts) |
| Leadership & Experience vertical timeline | [`src/data/leadership.ts`](./src/data/leadership.ts) |
| Certifications & job simulations (issuers, dates, credential URLs, images) | [`src/data/certifications.ts`](./src/data/certifications.ts) |
| Education (confirming ISSM MBA awarding university) | [`src/data/education.ts`](./src/data/education.ts) |
| Beyond Work interests | [`src/data/beyond.ts`](./src/data/beyond.ts) |

---

## Common Updates

### 1. Upload your Résumé PDF
1. Save your PDF at `public/resume/Muhil_Vannan_Resume.pdf`.
2. Open `src/data/profile.ts` and update:
   ```ts
   resumeAvailable: true,
   ```

### 2. Add Notion, GitHub, Deck, or IEEE Paper Links
1. Open `src/data/projects.ts`.
2. Find the project (for example `boat-beyond-the-bass`).
3. Paste your live URL into `url`:
   ```ts
   { label: 'Notion Case Study', url: 'https://notion.so/...', kind: 'notion' },
   ```
   Leaving `url: ''` shows a clean honest `"link pending"` badge instead of a broken link.

### 3. Replace a Project Cover Image
1. Drop your screenshot, slide cover, or field visit photo into `public/images/projects/` (for example `boat-slide.jpg`).
2. In `src/data/projects.ts`, update:
   ```ts
   coverImage: '/images/projects/boat-slide.jpg',
   coverIsPlaceholder: false,
   ```

### 4. Fill in Certification Details (Issuer, Date, Credential URL, Image)
1. Open `src/data/certifications.ts`.
2. Replace `null` values with real strings:
   ```ts
   issuer: 'Forage (or actual issuer)',
   completionDate: 'March 2026',
   credentialUrl: 'https://...',
   certificateImage: '/images/certificates/pm-sim.jpg',
   ```

### 5. Add Achievement Certificate Photos
1. Drop certificate scans into `public/images/certificates/`.
2. Open `src/data/achievements.ts` and add `certificateImage: '/images/certificates/filename.jpg'` on that achievement. A clickable **Certificate** lightbox button appears automatically.

### 6. Confirm ISSM Chennai Awarding University Affiliation
ISSM Chennai's flagship dual programme combines a PGPM (ISSM) with an MBA degree pathway (such as Alagappa University or an international track with MUST, depending on enrollment). Once confirmed on your enrollment letter, open `src/data/education.ts` and fill in:
```ts
awardingUniversity: 'Exact awarding university name',
```

### 7. Swap Your Personal Photographs
- Hero portrait: replace `public/images/profile/muhil-hero.jpg`
- About portrait: replace `public/images/profile/muhil-writing.jpg`
- MUN photo: replace `public/images/events/sathyabama-mun-2025.jpg`
- Stage & auditorium photos: `public/images/events/muhil-stage-summit.jpg` and `muhil-auditorium.jpg`

Tip: Keep the same filename to update automatically, or update the path in `src/data/profile.ts` / `achievements.ts` / `leadership.ts`.

### 8. Add a New Project
Copy any existing project object in `src/data/projects.ts`, give it a unique `id` (lowercase with hyphens, e.g., `'new-case-study'`), increment `number` (`'09'`), and save. It automatically shows up in the grid, filters, and deep-link drawer (`#project/new-case-study`).

---

## Previewing Locally

1. Install **Node.js LTS** from [https://nodejs.org](https://nodejs.org).
2. Open this folder in VS Code or Terminal and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

---

## Deploying & Updating on Vercel

1. Push this folder to a GitHub repository (e.g., `muhil-portfolio`).
2. Sign in to [https://vercel.com](https://vercel.com) → **Add New Project** → import that repository.
3. Vercel automatically detects Vite (`vercel.json` is already included). Click **Deploy**.
4. Whenever you edit a file in `src/data/` or `public/` and push to GitHub, Vercel automatically rebuilds and updates your live website in under a minute.

Before deploying, you can also run:
```bash
npm run build
```
to verify there are zero TypeScript or build errors.

---

## Working With Future AI Edits
Whenever you come back to update your portfolio, you can simply tell the assistant:
- *"Add my Notion link for boAt: [URL]"*
- *"I uploaded my résumé PDF — enable the Download button"*
- *"Add this new summer internship under Leadership & Experience"*
- *"Update the issuer and date for my 4 job simulations"*
Because all content is cleanly isolated in `src/data/`, future updates stay fast and won't break your design.
