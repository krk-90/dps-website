# Implementation decisions

Updated: 2026-11-30

## Current architecture

- The site is a bilingual (Telugu/English) Next.js static export. It has no database, upload form, or content-management backend.
- Gallery content is maintained in `src/data/gallery.ts`; changes require a new production build before deployment.
- The gallery detail route is `src/app/gallery/[slug]/page.tsx`. `generateStaticParams()` creates a static route for every gallery item's unique `slug`.

## Gallery behavior

- Gallery cards link to their detail pages. The cover photo is stored in `image`; detail copy is in `description.en` and `description.te`.
- Additional detail photos belong in `images` as `{ src, alt }` entries. Empty arrays intentionally show a localized “More photos will be added here soon” message.
- Keep each `slug` unique and stable because it is part of the public URL.
- The localized “Back to gallery” link returns to `/gallery/`. A localized scroll-to-top button appears after scrolling down.
- Duplicate gallery entries were removed; React list keys now use stable slugs.

## Design and accessibility

- Keep the existing brand colors, typography, layout, and bilingual behavior. Recent visual updates are intentionally limited to subtle photo motion, card depth/hover feedback, and visible keyboard focus.
- The home hero headline scales down on narrow viewports to prevent clipping.
- The first three gallery-card images load eagerly to cover the desktop first row; later cards stay lazy-loaded. Next.js 16's deprecated `priority` prop was replaced with `loading="eager"`.
- The existing reduced-motion CSS rule disables animations and smooth scrolling for visitors who request reduced motion.
- Unknown routes use the bilingual, brand-styled `src/app/not-found.tsx` page, with clear links back to the homepage and gallery.

## Audit notes

- Audited `/`, `/gallery/`, `/contact/`, and all six generated gallery detail routes.
- The homepage's “Our activities” card previously linked to the gallery. It is now labeled “Community moments” to match its destination; a separate activities page was not added.
- Gallery detail pages now generate a title from their item data instead of inheriting the generic site title.
- The contact page is informational and uses `mailto:`, `tel:`, and website links; it does not submit a form.

## Validation completed

- `npm run lint`, `npm run type-check`, and `npm test` pass.
- `npm test` runs gallery data unit tests, builds the static site, and runs route integration and static-link security checks, including the exported 404 page.
- `npm audit` reports zero vulnerabilities after upgrading Next.js, `eslint-config-next`, Vitest, and compatible transitive dependencies.
- Browser smoke checks: routes and mobile menu load, no browser console errors, no horizontal overflow across 320px, 375px, 768px, 1024px, and 1366px widths, and the gallery scroll-to-top interaction works.

## For the next contributor

When adding gallery content, update `src/data/gallery.ts`, provide meaningful alt text and both locale strings, then run the checks above. If introducing a new remote image host, verify it against `next.config.ts` and test the exported site. Continue using the static-data approach unless a backend or admin upload feature is explicitly requested.

There are no API route handlers or server-side endpoints at present. Add endpoint tests alongside any future endpoint implementation rather than creating a test for a nonexistent API.
