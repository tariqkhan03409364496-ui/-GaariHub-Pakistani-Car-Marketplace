# AzureLine Transport — Premium Transportation Website

A premium passenger-transport company website built with **Next.js 16, React 19, TypeScript, Tailwind CSS v4,
Framer Motion and Lucide icons**, with Supabase (database + auth) and Vercel hosting planned in later phases.

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full plan, data model and phase status.

## Run it locally

Requirements: Node.js 20.9 or newer.

```bash
cd transport
npm install
cp .env.example .env.local   # values are optional until Phase 4
npm run dev
```

Open http://localhost:3000.

| Command         | What it does |
|-----------------|--------------|
| `npm run dev`   | Development server with hot reload |
| `npm run build` | Production build (also type-checks) |
| `npm start`     | Serve the production build |
| `npm run lint`  | ESLint |

## Where to change things

| You want to change…                         | Edit |
|---------------------------------------------|------|
| Company name, phone, WhatsApp, email, address, hours, social links | `src/config/site.ts` |
| Colours, fonts, shadows, radii               | `src/app/globals.css` (`@theme` block) |
| Photos                                       | `src/lib/data/images.ts` |
| Services / fleet                             | `src/lib/data/services.ts`, `src/lib/data/fleet.ts` (moves to Supabase in Phase 4) |
| Stats, testimonials, "why choose us"         | `src/lib/data/home.ts` — **sample content, replace with real figures and reviews before launch** |

## Project structure

```
src/
  app/(site)/        Public pages sharing the navbar and footer
  app/not-found.tsx  Custom 404
  components/ui/     Design-system primitives (Button, Container, SectionHeading, Reveal…)
  components/layout/ Navbar, Footer, Logo, floating WhatsApp button
  components/cards/  ServiceCard, VehicleCard (reused across pages)
  components/home/   Home page sections
  config/site.ts     Brand + contact details
  lib/data/          Typed content
  types/             Shared TypeScript types
```

## Deploying to Vercel (Phase 9 preview)

This app lives in the `transport/` folder of the repository, so when importing the repo in Vercel set
**Root Directory = `transport`**. Framework preset: Next.js. Environment variables are listed in `.env.example`.
