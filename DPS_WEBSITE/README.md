# Dhammapada Philomath Society website

A bilingual static Next.js website with Home, Gallery, and Contact Us pages. Gallery entries are stored in `src/data/gallery.ts`; no database or backend service is used. The production build creates an `out` directory for static hosting.

For GoDaddy, choose a Linux Web Hosting/cPanel plan that allows custom file uploads and includes or supports HTTPS. This static site does not need a Node.js runtime on the hosting plan.

## Build for GoDaddy static hosting

1. Install Node.js 20.9 or newer on the build computer.
2. Set `CLOUDINARY_URL` in a local `.env.local` file (or as a CI build secret), using the format `cloudinary://<api_key>:<api_secret>@<cloud_name>`. Replace the placeholders with your Cloudinary account values; do not add the real value to source files, commit it, or use a `NEXT_PUBLIC_` prefix. `.env*` files are ignored by Git.
3. From this directory, run:

   ```bash
   npm ci
   npm run build
   ```

   The build downloads gallery images into `public/gallery-generated` and includes them in `out`. Cloudinary credentials are used only during the build and are not included in the exported site. The images themselves remain public and downloadable.
4. Upload the **contents** of `out` to the website's document root in GoDaddy cPanel (usually `public_html`). Do not upload the source folder or `.next`.
5. Enable HTTPS for the domain in GoDaddy.

The language toggle switches between Telugu and English and remembers the selection in the visitor's browser. To update gallery entries, edit `src/data/gallery.ts` and the asset list in `scripts/sync-gallery-assets.mjs`, then rebuild.

## Tests and checks

Run `npm test` to run the gallery unit tests, build the static site, and validate exported routes and rendered links. You can also run the suites separately with `npm run test:unit`, `npm run test:integration`, or `npm run test:security`. The integration and security commands build the site first.

This project has no API route handlers or server-side endpoints, so there are no API endpoint tests; route integration tests cover the generated static pages instead.

## Local development

Set `CLOUDINARY_URL` in `.env.local` before starting the development server; image assets are synchronized automatically.

```bash
npm run dev
```

Open `http://localhost:3000`.
