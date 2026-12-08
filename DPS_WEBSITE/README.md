# Dhammapada Philomath Society website

A bilingual static Next.js website with Home, Gallery, and Contact Us pages. Gallery entries are stored in `src/data/gallery.ts`; no database or backend service is used. The production build creates an `out` directory for static hosting.

## From downloading Node.js to running the website

Node.js and npm are needed on the computer used to install dependencies, preview the site, and create the production files. The GoDaddy hosting account does not need Node.js because it serves the finished static files.

### Install Node.js on Windows

1. Go to [nodejs.org/en/download](https://nodejs.org/en/download) and download the Windows installer (`.msi`) for a currently supported LTS release. Use the x64 installer for most Windows computers. The version must be Node.js 20.9 or newer.
2. Run the installer, accept the license, keep the standard options (including adding Node.js to `PATH` and installing npm), and finish setup.
3. Close and reopen PowerShell or VS Code so the updated `PATH` is loaded.
4. Verify the installation:

   ```powershell
   node --version
   npm --version
   ```

   The first command should report `v20.9.0` or newer. If either command is not recognized, restart the terminal; if it still fails, rerun the Node.js installer and make sure its PATH option is enabled.

### Install dependencies and run a local preview

Open PowerShell in the project folder—the folder containing `package.json`—then run:

```powershell
npm ci
npm run dev
```

`npm ci` installs the exact dependency versions recorded in `package-lock.json`. It is needed the first time on a computer and again after dependencies change. Keep the terminal open while the development server is running, then open [http://localhost:3000](http://localhost:3000) in a browser. Press **Ctrl+C** in that terminal to stop it.

### Create the files for hosting

Stop the development server, then run this in the same project folder:

```powershell
npm run build
```

When it succeeds, the static website is in the generated `out` folder. Upload the **contents** of `out` to the hosting document root as described below; do not upload the source project, `node_modules`, or `.next`.

## Hosting the website for the client

The website is a static site and can be hosted on GoDaddy Linux Web Hosting with cPanel. The client does not need to install Node.js, run a server, provide Cloudinary credentials, or set up a database.

### Prepare the website files

The developer builds the site and gives the client the contents of the generated `out` folder. All website photos are included locally in the export, so no external image service or credentials are needed.

### Upload to GoDaddy

1. Sign in to GoDaddy and open **My Products**.
2. Find the Linux Web Hosting plan, select **Manage**, then open **cPanel Admin**.
3. In cPanel, open **File Manager** and navigate to the website's document root. For the primary domain this is usually `public_html`; an addon domain may use a different folder.
4. If the folder already contains a website, make a backup before replacing its files.
5. Upload the contents of `out` to the document root. You can upload a ZIP of the `out` contents and extract it there. Make sure `index.html`, the `_next` folder, and the `gallery` folder are directly inside the document root—not inside an extra `out` folder.
6. In GoDaddy, enable an SSL certificate for the domain. Once it is active, enable HTTPS redirection if the hosting control panel provides that option.
7. Visit the site's `https://` address and check the home page, gallery, contact page, language toggle, and photos.

If the domain is registered somewhere else, connect it to the GoDaddy hosting plan using the DNS values shown in the hosting account. DNS changes can take time to become visible.

### Updating the website

When the site changes, the developer rebuilds it and uploads the new contents of `out` to the same document root. Gallery photos are stored in `public/gallery`; update those files and `src/data/gallery.ts` before rebuilding to change gallery content.

## Tests and checks

Run `npm test` to run the gallery unit tests, build the static site, and validate exported routes and rendered links. You can also run the suites separately with `npm run test:unit`, `npm run test:integration`, or `npm run test:security`. The integration and security commands build the site first.

This project has no API route handlers or server-side endpoints, so there are no API endpoint tests; route integration tests cover the generated static pages instead.

## Local development

```bash
npm run dev
```

Open `http://localhost:3000`. All site photos are served locally; no Cloudinary configuration or network access is needed to start the development server or build the site.
