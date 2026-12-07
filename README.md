# GaariHub – Pakistani Car Marketplace

A buy-and-sell site for cars and bikes in Pakistan. It is a static site (HTML, CSS and plain JavaScript) that stores listings in **Supabase** and is hosted on **Vercel**.

## Files

| Path | What it is |
|------|------------|
| `index.html` | The page |
| `css/style.css` | Styling (light and dark theme) |
| `js/config.js` | Supabase URL and anon key (empty = use sample data) |
| `js/data.js` | Cities, colours and sample listings used when no database is set |
| `js/app.js` | Filters, sorting, saved ads, installment calculator, posting ads, Supabase calls |
| `supabase/schema.sql` | Database table, security rules and sample listings |
| `scripts/inject-env.js` | Vercel build step that writes `js/config.js` from environment variables |
| `vercel.json` | Vercel settings |

## 1. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste the contents of `supabase/schema.sql`, and click **Run**.
3. Copy your **Project URL** (Project Settings → Data API) and your public key (Project Settings → API Keys): either the **publishable** key (`sb_publishable_...`) or, under the *Legacy API Keys* tab, the **anon public** key (`eyJ...`). Never use the secret / `service_role` key.

## 2. Deploy on Vercel

1. At [vercel.com](https://vercel.com), click **Add New → Project** and import this GitHub repository.
2. Leave **Framework Preset** as **Other** (the build settings come from `vercel.json`).
3. Under **Environment Variables**, add:
   - `SUPABASE_URL` = your Project URL
   - `SUPABASE_ANON_KEY` = your anon public key
4. Click **Deploy**. Every push to the main branch redeploys the site.

The anon key is designed to be public. The row level security rules in `schema.sql` let visitors read listings and post new ads, but not edit or delete them.

## Run locally

Open `index.html` in a browser, or run `npx serve .`. With `js/config.js` empty, the site shows the sample listings.
