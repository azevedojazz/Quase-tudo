# Quase Tudo Beta

Mobile-first inventory beta for Brazilian resellers and sacoleiras. The app is built with Next.js App Router and Supabase SSR, and it ships the lean scope from the plan: auth, onboarding, catalog, stock movements, dashboard, in-app low-stock alerts, activation tracking, and installable PWA shell.

## Stack
- Next.js 16 App Router
- React 19
- Supabase Auth, Postgres, Storage, and RLS
- Tailwind CSS 4
- Vitest + Testing Library

## Local setup
1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Fill `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Run the SQL in `supabase/schema.sql` inside your Supabase SQL editor.
5. Start the app with `npm run dev`.

## Supabase notes
- The SQL creates all public tables, RLS policies, helper functions, and the `product-images` bucket.
- Auth uses email OTP / magic link via `/auth/callback`.
- Product photos are stored under `{userId}/filename` in the private bucket and exposed through signed URLs.
- Stock writes must go through the `create_stock_movement` RPC to keep `products.current_stock` consistent.

## Key routes
- `/`: landing page and waitlist capture
- `/auth`: magic-link sign-in
- `/onboarding`: create the first organization
- `/dashboard`: daily metrics and low-stock focus
- `/products`: searchable product list
- `/products/new`: create a product
- `/products/[id]`: product detail, edit form, and movement form
- `/movements`: filterable movement history
- `/settings`: support and beta operations checklist

## Beta operations docs
- `docs/beta-ops-checklist.md`
- `docs/founder-beta-playbook.md`

## Tests
- `npm run lint`
- `npm run test`
- `npm run build`
