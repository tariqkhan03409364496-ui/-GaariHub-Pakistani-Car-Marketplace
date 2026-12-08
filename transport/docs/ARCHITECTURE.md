# AzureLine Transport — Architecture & Delivery Plan

This document is the Phase 1 output: what we are building, how it is organised, and the order we build it in.
"AzureLine Transport" is a working brand name. Every brand detail (name, phone, email, address, social links)
lives in one file, `src/config/site.ts`, so renaming the company is a one-file change.

---

## 1. Product overview

A premium passenger-transport company website (bus rental, airport transfers, corporate/staff/school
transport, events, tours, luxury chauffeur) with:

- A public marketing site (Home, About, Services, Fleet, Booking, Contact, Blog).
- A booking request system that stores requests in Supabase and emails the team.
- Customer accounts (sign up / sign in, see "My bookings").
- A secure admin dashboard to manage bookings, customers, fleet, services, blog, inquiries and site content.

## 2. Technology stack

| Layer          | Choice                                   | Why |
|----------------|------------------------------------------|-----|
| Framework      | Next.js 16 (App Router, Cache Components) | Server components, fast static shell + streaming, API routes, first-class on Vercel |
| Language       | TypeScript (strict)                      | Safer refactors, typed database rows |
| Styling        | Tailwind CSS v4 (CSS-first `@theme`)     | Design tokens in one place, no runtime CSS |
| Motion         | Framer Motion                            | Subtle reveal/stagger animations, respects "reduce motion" |
| Icons          | Lucide React                             | Consistent stroke icon set (brand logos are inline SVG) |
| Database       | Supabase Postgres + Row Level Security   | Managed Postgres, auth and storage in one |
| Auth           | Supabase Auth (email + password)         | Cookie sessions via `@supabase/ssr` |
| Validation     | Zod (added in Phase 4)                   | One schema shared by forms and API routes |
| Email          | Resend REST API via `fetch` (no SDK)     | Booking / inquiry notifications, optional |
| Hosting        | Vercel                                   | Zero-config Next.js hosting, preview deploys per branch |

Dependencies are kept deliberately small: `next`, `react`, `framer-motion`, `lucide-react`, and later
`@supabase/supabase-js`, `@supabase/ssr`, `zod`.

## 3. Design system (Phase 2)

- **Palette**: navy `#050B1A → #16305A`, premium blue accent `#2563EB / #3B82F6`, white, cool greys `#F5F7FB → #E2E8F0`.
- **Type**: *Plus Jakarta Sans* for headings (tight tracking, semibold), *Inter* for body text. Self-hosted by `next/font` (no layout shift, no external requests at runtime).
- **Shape & depth**: 16–24px radii, soft layered shadows (`shadow-soft`, `shadow-card`), 1px hairline borders.
- **Motion**: fade-up reveals on scroll (once), 0.5–0.7s ease-out, staggered lists; disabled automatically for users who prefer reduced motion.
- **Layout**: 1240px max content width, 8px spacing scale, sections 96–128px vertical rhythm on desktop, 64–80px on mobile.
- **Pattern**: every page opens with a dark navy hero so the transparent navigation reads consistently.

## 4. Routes

| Route                     | Type             | Phase |
|---------------------------|------------------|-------|
| `/`                       | Home             | 2 |
| `/about`                  | About us         | 3 |
| `/services`, `/services/[slug]` | Services list + detail | 3 |
| `/fleet`                  | Fleet showcase (filter by category) | 3 |
| `/booking`                | Booking form + confirmation | 3 (UI) / 6 (backend) |
| `/contact`                | Contact page, map, WhatsApp | 3 (UI) / 4 (storage) |
| `/blog`, `/blog/[slug]`   | Blog list + article | 3 |
| `/login`, `/register`, `/account` | Customer auth + "My bookings" | 5 |
| `/admin/*`                | Admin dashboard (bookings, customers, fleet, services, blog, inquiries, content) | 5 |
| `/api/bookings`, `/api/contact` | Server endpoints (validation, DB insert, email) | 4 / 6 |
| `not-found`               | Custom 404        | 2 |
| `sitemap.xml`, `robots.txt` | SEO            | 7 |

## 5. Folder structure

```
transport/
├─ docs/                      Architecture and setup notes
├─ public/                    Static files (favicon, og image)
├─ supabase/                  SQL: schema, RLS policies, seed data (Phase 4)
└─ src/
   ├─ app/
   │  ├─ layout.tsx           Root HTML, fonts, global metadata
   │  ├─ not-found.tsx        Custom 404
   │  ├─ (site)/              Public website (shares Navbar + Footer)
   │  │  ├─ layout.tsx
   │  │  └─ page.tsx          Home
   │  ├─ admin/               Admin dashboard (own layout, Phase 5)
   │  └─ api/                 Route handlers (Phase 4+)
   ├─ components/
   │  ├─ ui/                  Design-system primitives (Button, Container, SectionHeading, Reveal…)
   │  ├─ layout/              Navbar, Footer, Logo, WhatsApp button
   │  └─ home/                Home page sections
   ├─ config/site.ts          Brand, contact details, navigation
   ├─ lib/
   │  ├─ data/                Typed content (services, fleet, testimonials…) — seed + fallback for Supabase
   │  └─ utils.ts             Small helpers (cn, formatters)
   └─ types/                  Shared TypeScript types
```

Frontend/backend separation: UI components never talk to the database with elevated rights. Reads of
public data use the anon key (RLS-protected). Writes go through `app/api/*` route handlers which validate
with Zod and run on the server; the service-role key is only imported from `lib/supabase/admin.ts`,
which is marked `server-only` so a build fails if it is ever imported into browser code.

## 6. Data model (implemented in Phase 4)

```
auth.users ─1:1─ profiles (role: customer | admin)
                    │
                    └─0:1─ customers ─1:N─ bookings ─N:1─ services
                                                  └─N:1─ vehicles
contact_messages      blog_posts      site_content (key → jsonb)
```

| Table | Key columns | Notes |
|-------|-------------|-------|
| `profiles` | `id` (= `auth.users.id`), `full_name`, `phone`, `role` | Created by trigger on sign-up. "Users" table. |
| `customers` | `id`, `profile_id?`, `full_name`, `email` (unique), `phone`, `company` | Guests are customers too; linked to a profile when they register with the same email. |
| `services` | `slug`, `title`, `summary`, `description`, `features[]`, `image_url`, `icon`, `is_featured`, `is_active`, `sort_order` | |
| `vehicles` | `slug`, `name`, `category`, `passengers`, `luggage`, `facilities[]`, `description`, `image_url`, `is_featured`, `is_active` | |
| `bookings` | `reference` (e.g. `AZL-7K3Q9P`), `customer_id`, `user_id?`, `service_id?`, `vehicle_id?`, pickup/destination/date/time, `passengers`, `notes`, `status`, `admin_notes` | Status: pending → approved / rejected → in_progress → completed / cancelled |
| `contact_messages` | `name`, `email`, `phone`, `subject`, `message`, `status` | new / read / replied / archived |
| `blog_posts` | `slug`, `title`, `excerpt`, `content` (Markdown), `cover_image`, `category`, `author`, `published`, `published_at` | |
| `site_content` | `key`, `value jsonb` | Editable hero text, stats, contact details |

**Row Level Security summary**

- Public (anon): read active services/vehicles, published blog posts, site content. No direct writes.
- Customers: read their own profile, customer record and bookings; update their own profile.
- Admins (`profiles.role = 'admin'`, checked by a `security definer` function `is_admin()`): full access.
- Booking and contact inserts happen in server route handlers after validation.

## 7. Environment variables

See `.env.example`. Only variables prefixed `NEXT_PUBLIC_` reach the browser. The service-role key and
the Resend key are server-only.

## 8. Phase plan & status

| Phase | Scope | Status |
|-------|-------|--------|
| 1 | Planning & architecture: this document, scaffold, folder structure, env template | ✅ Done |
| 2 | UI/UX design system: tokens, fonts, primitives, navbar, footer, home page, 404 | ✅ Done |
| 3 | Frontend: About, Services (+detail), Fleet, Booking UI, Contact, Blog (+detail) | ⏳ Next |
| 4 | Supabase: schema, RLS, seed, data layer, contact form storage | |
| 5 | Auth & admin dashboard | |
| 6 | Booking system backend, status workflow, email notifications | |
| 7 | Testing & optimisation: SEO (metadata, sitemap, JSON-LD), Lighthouse, a11y, error states | |
| 8 | GitHub: repo hygiene, README, CI build check | |
| 9 | Vercel deployment: project settings, env vars, domain | |
