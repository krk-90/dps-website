# Dhammapada Philomath Society website

A bilingual static Next.js website with Home, Gallery, and Contact Us pages. Gallery entries are stored in `src/data/gallery.ts`; no database or backend service is used. The production build creates an `out` directory for static hosting.

For GoDaddy, choose a Linux Web Hosting/cPanel plan that allows custom file uploads and includes or supports HTTPS. This static site does not need a Node.js runtime on the hosting plan.

## Build for GoDaddy static hosting

1. Install Node.js 20.9 or newer on the build computer.
2. From this directory, run:

   ```bash
   npm ci
   npm run build
   ```

3. Upload the **contents** of `out` to the website's document root in GoDaddy cPanel (usually `public_html`). Do not upload the source folder or `.next`.
4. Enable HTTPS for the domain in GoDaddy.

The language toggle switches between Telugu and English and remembers the selection in the visitor's browser. To update gallery entries, edit `src/data/gallery.ts` and rebuild.

## Local development

```bash
npm run dev
```

Open `http://localhost:3000`.
