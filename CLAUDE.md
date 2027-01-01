# DRAPÉ: fashion store with AI virtual try-on

Shopping flow inspired by Myntra. Own name, logo, colours and images. Never copy Myntra branding, assets or product photos.

## Status
- Steps 0-6 done. Supabase project "drape" is live in Mumbai (ref dzisgiqxsqietuanldbh). Next: step 7 (wishlist and cart), only after the user says "next".
- Store name: DRAPÉ (use "drape" in URLs and package names)
- Design direction: B, Indigo Mill (chosen)

## Working rules
- Be concise. No preamble, praise or recap.
- Read only the files needed. Search before opening large files.
- Minimal, targeted edits. No whole-file rewrites or unasked refactors.
- If something important is unclear, ask one question. Otherwise state the assumption and proceed.
- Changes touching 3+ files: give a plan of up to 5 lines and wait for OK.
- Reuse existing code, styles and libraries. Ask before adding dependencies.
- Run the build or tests before saying it's done. Never claim untested work is verified.
- If a fix fails twice, stop and explain the likely cause.
- Finish with: files changed, how to check, open issues (short).
- Do everything you can yourself instead of giving the user manual steps. Ask only for important permissions (cost, accounts, logins, deleting data, publishing) or things only the user can do.
- Plan with Opus 5.6, implement with Sonnet 5.6 (user runs `/model opusplan`; enter plan mode to plan). If the current model does not fit the task, say so before starting.

## Learning rules
The user is a beginner and must be able to explain the whole project. Assume no prior knowledge. After each step, explain in depth, in simple words (no line limit; this replaces the old 10-line limit and overrides "be concise" for explanations). Define every technical word the first time it appears, say why each tool is needed, use everyday comparisons, and walk through real code from the project. Cover:
1. What was built and why
2. Which files changed and what each does
3. How the data flows (screen → server → database)
4. Why this approach, and one alternative
5. Two questions someone might ask, with short answers

Explain every concept in three parts: (1) a real-life example, (2) the correct technical meaning, (3) exactly what we did in this project, with the file and real code. Never give only the comparison.

Go deep: the user found short explanations too small. For each concept also explain why it exists (what goes wrong without it), what happens step by step inside the computer, the real code line by line, and how it connects to earlier steps. Prefer a few ideas explained fully over many explained in one line. Plans are explained this way too.

Then list the important terms from the step with plain meanings, including how websites work underneath. Do not quiz the user or end explanations with questions. Add the same notes to LEARN.md, step by step. Do not start the next step until the user says "next".

## Stack
Approved by the user. Mobile-first.
- Installed: Next.js 16 (App Router), React 19, TypeScript 6, Tailwind 4, Base UI, Motion, Lucide, Vitest, Playwright
- Step 2: Supabase (database, login, file storage), @supabase/ssr, Zod. Step 6: React Hook Form. Step 8: Razorpay test mode
- Step 10: FASHN Try-On Max. Hosting: Vercel
- Page transitions use React ViewTransition; Motion is for in-page effects
- Checks: npm run lint, npm test, npm run build, then npm run test:e2e
- This Next.js version is newer than most examples: read node_modules/next/dist/docs first (see AGENTS.md)

## Scope
- Core: home, listing with filters and sort, product page with sizes, search, wishlist, cart, login, checkout (test payments only), order history.
- 20 dummy products.
- Extra: virtual try-on (below).

## Folder structure
```
src/
  app/                    Pages and routes only; keep these thin
    (shop)/               home, products, products/[slug], search, collections/[slug]
    (account)/            login, wishlist, orders, my-model
    cart/  checkout/  try-on/
    api/                  payment webhook, try-on job status
  features/               One folder per feature; new feature = new folder
    home/  catalog/  search/  wishlist/  cart/  auth/  checkout/  orders/  try-on/
      components/         UI for this feature
      queries.ts          reads from the database
      actions.ts          writes to the database (server only)
      types.ts
    try-on/providers/     one file per AI service behind a shared interface
  components/ui/          Design system: Button, Card, Input, Skeleton, EmptyState
  lib/                    Supabase clients, price formatting, shared helpers
  styles/                 Design tokens: colours, fonts, spacing
supabase/
  migrations/             Database changes, in order
  seed.sql                20 dummy products
public/                   Logo and static images
```
Rule: features may use `components/ui` and `lib`; pages assemble features.

## Database tables
Catalogue (public read)
- categories: id, name, slug, department (men/women), garment_type (upper/lower/full/footwear)
- products: id, category_id, name, slug, brand, description, fabric, colour, price, mrp, is_trending, created_at, search (generated full-text column)
- product_images: id, product_id, url, alt, position, kind (model/flat/detail; never use detail for try-on)
- product_variants: id, product_id, size, position, stock, body measurements each size is made for (chest, waist, hips, foot) in cm
- collections: id, title, slug, description, cover_url
- collection_products: collection_id, product_id, position

Shopping (owner only)
- profiles: id (= login user), full_name, department preference
- addresses: id, user_id, name, phone, line1, city, state, pincode
- wishlist_items: user_id, product_id
- cart_items: user_id, variant_id, quantity
- orders: id, user_id, status, total, address snapshot, payment_ref, created_at
- order_items: id, order_id, variant_id, name, size, price at purchase, quantity

Try-on (owner only, private file storage)
- body_profiles: user_id, height, weight, chest, waist, hips, inseam, foot_length, fit preference, adult_confirmed_at, consent_at
- body_photos: id, user_id, storage_path, kind (face/full_body)
- garments: id, user_id, product_id (or empty), image_path, source_url, garment_type
- tryon_jobs: id, user_id, garment_id, body_photo_id, provider, status, result_path, suggested_size, error, created_at

Row Level Security on every table. Prices in whole paise. Totals calculated on the server.

## Try-on rules
- Input is the user's real full-body photo, so face, skin tone and shape come from the photo. Do not generate a random model.
- Measurements drive size suggestion and fit notes. Do not claim they make the image dimensionally exact.
- Garment sources: store product, uploaded image/screenshot, or a product link plus an uploaded image. No scraping of Myntra.
- Users must be 18+, upload only their own photos, and give consent. Everyday, non-revealing clothing only.
- Photos live in a private bucket with short-lived links and can be deleted by the user at any time.
- Label results "AI preview; actual fit may vary".
- AI keys stay on the server. Limit try-ons per user per day.

## Build order
1. Project setup, design system, logo, header/footer
2. Database tables and 20 products
3. Home page
4. Listing with filters, sort and search
5. Product page with sizes
6. Login
7. Wishlist and cart
8. Checkout (test payments) and order history
9. My Model: photos, measurements, consent
10. Try-on for store products
11. Try-on for outside garments (upload, link + image)
12. Polish: motion, speed, accessibility, check at 375/768/1440px

## Design quality
- Premium, editorial fashion-magazine look, not a generic template.
- Define the design system first (colours, two fonts, spacing, buttons, cards) and use it everywhere.
- Strong home: large hero, curated collections, trending products.
- Subtle motion: image change on hover, page transitions, add-to-cart feedback. Respect reduced-motion settings.
- Consistent, high-quality, free-to-use product photos; record each source and licence.
- Loading skeletons, helpful empty and error states.
- Fast, accessible, polished at 375px, 768px and 1440px.

## Design directions (B chosen; A kept for reference)
**A. Contact Sheet**: a photographer's proof sheet.
- Colours: ink #111315, white #FFFFFF, grease-pencil red #D7261E
- Fonts: Bodoni Moda (headings), Hanken Grotesk (text)
- Square corners, tight photo grids, red hand-drawn circles marking wishlist and selected items.

**B. Indigo Mill**: an Indian textile label.
- Colours: indigo #1F2A5C, marigold #F2A900, cool cloth #EEF1F5
- Fonts: Rozha One (headings), Hind (text)
- Large indigo colour blocks, stitched-line dividers, product details styled like woven labels.

## Data rules
- Supabase keys are server-only (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`), read through `src/lib/env.ts`.
- Logged-in reads and writes use `createSessionClient()`; private pages and actions call `requireUser()` (features/auth).
- Email confirmation is OFF while building. Before launch: add SMTP, turn it on, and test the email links.
- Change live auth settings with `config push --workdir` on a file declaring only those settings; preview with `config diff`.
- Browser tests log in as the test shopper (E2E_EMAIL, E2E_PASSWORD in .env.local).
- Catalogue reads are cached for about a minute and checked with Zod in `features/catalog/types.ts`.
- Never edit a migration that has been run; add a new numbered file.
- Filters live in the address (features/catalog/filters.ts, parse-filters.ts). Give filter navigations transitionTypes ["filter"] so the page does not fade.
- Product photo sources: `public/products/SOURCES.md`.
- New migrations: preview with `npx supabase db push --remote=dzisgiqxsqietuanldbh --dry-run`, then run without `--dry-run`. Ask the user before anything that deletes data.
