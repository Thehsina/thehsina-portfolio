<img src="public/projects/crumbs-dictionary/logo-trimmed.png" alt="Crumb's Dictionary" width="320" />

Personal frontend developer portfolio built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS**.

## Featured Projects

- **Minddo** — All-in-one personal life-management PWA powered by SAM (Smart Action Manager).
- **Sellory** — Multi-tenant commerce operations platform for orders, inventory, invoicing, and analytics.
- **Crumb's Dictionary** — Interactive children's picture and phonics dictionary web app (*"Little bites of big words"*).

## Highlights

- Pure-white & burnt-coral design system with Light / Dark mode support
- Animated walk-to-run intro and scroll-reactive Hijabi coder companion (`HijabiCoderBuddy`)
- Scroll-tracked horizontal Featured Projects showcase & interactive Case Study routes (`/projects/[slug]`)
- Cursor spotlight glow, brand-colored Tech Stack, Dubai live clock, and soft lo-fi Web Audio toggle

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19, Tailwind CSS v4, Lucide Icons
- **Language:** TypeScript

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Useful Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

## Visitor Counter (Vercel + Upstash Redis)

The `/api/visitor` route persists unique visitors via Upstash Redis when these environment variables are set:

- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `VISITOR_BASE_OFFSET` *(optional starting offset)*

## Project Structure

```text
src/
  app/          # Routes, layout, global styles
  components/   # Sections, interactive UI, case study views
  data/         # Project case study data (projects.ts)
  lib/          # Config & screenshot asset helpers
public/         # Portrait, brand logos, and project assets
```
