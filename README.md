# Tech Vision — Storefront

A standalone, public shop website (separate from the POS desktop app) that reads
products/categories live from the same Supabase database your POS uses, and lets
customers place orders online. When an order is placed, stock is deducted
immediately — the POS Inventory/POS Terminal screens will show the reduced stock
right away since they read from the same database.

## 1. Run the two SQL migrations first (one-time setup)

In your Supabase project → SQL Editor, run these (if you haven't already):

1. `20260819071500_public_storefront_access.sql` — lets the public site read
   products/categories/shop info safely (never cost price or supplier data).
2. `20260819080500_online_orders.sql` — adds the `online_orders` table and the
   `place_online_order()` function that safely deducts stock when an order comes in.

Then run once: `NOTIFY pgrst, 'reload schema';`

## 2. Local development

```bash
npm install
npm run dev
```

## 3. Deploy to Netlify

**Option A — drag & drop (fastest):**
```bash
npm install
npm run build
```
Then drag the generated `dist` folder onto https://app.netlify.com/drop

**Option B — connect a Git repo (recommended, auto-deploys on push):**
1. Push this folder to a new GitHub repo.
2. Netlify → "Add new site" → "Import an existing project" → pick the repo.
3. Build command: `npm run build` — Publish directory: `dist` (already set in
   `netlify.toml`, Netlify will detect it automatically).
4. Deploy.

## 4. Add your custom domain

Netlify → Site settings → Domain management → Add a domain → follow the DNS
instructions (point your domain's DNS to Netlify, or add a CNAME if using a
subdomain).

## 5. Seeing/processing orders in the POS

Orders placed on this site land in the `online_orders` table. Ask me to add an
"Online Orders" page to the POS app (sidebar) so staff can see incoming orders
and update their status (Confirmed / Preparing / Ready / Completed) — I didn't
build that yet since you didn't ask for it explicitly, just say the word and
I'll add it.

## Notes

- The Supabase URL/key are already filled in in `src/supabaseClient.ts` (they're
  the public anon key — safe to expose, same as any storefront). If you ever
  move to a different Supabase project, set `VITE_SUPABASE_URL` and
  `VITE_SUPABASE_ANON_KEY` in Netlify's environment variables and redeploy.
- Product images, category images, shop logo, WhatsApp number etc. all come from
  what you've already set up in the POS (Settings page / Inventory / Manage
  categories) — nothing to configure separately here.
- Cart is stored in the visitor's browser (localStorage), so it survives a page
  refresh but is private to that device/browser.
