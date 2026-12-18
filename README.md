# Dhammapada Philomath Society (DPS) Website

Official website for the Dhammapada Philomath Society. The site introduces the society, its Dhamma learning and community activities, and provides ways for visitors to explore the gallery and contact DPS.

**Live website:** https://dps-website-d411.onrender.com  
**Repository:** https://github.com/krk-90/dps-website

## Features

- Home page introducing the society.
- Gallery and individual gallery pages.
- English and Telugu language navigation.
- Contact links for phone, email, website, and map directions.
- Custom not-found page.
- Responsive interface built with Next.js and Tailwind CSS.

## Technology stack

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Lucide React](https://lucide.dev/) icons
- [Vitest](https://vitest.dev/) tests

## Repository layout

```text
dps-website/
├── README.md
└── DPS_WEBSITE/
    ├── package.json
    ├── package-lock.json
    ├── next.config.ts
    ├── public/
    ├── src/
    └── tests/
```

The Next.js application is inside `DPS_WEBSITE/`. When configuring a hosting provider, set this as the project root directory.

## Requirements

- Node.js 20 or newer (use an active LTS release).
- npm (comes with Node.js).
- Git.

Check your installed versions:

```bash
node --version
npm --version
git --version
```

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/krk-90/dps-website.git
   cd dps-website/DPS_WEBSITE
   ```

2. Install the exact dependencies from the lockfile:

   ```bash
   npm ci
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000.

The development server supports hot reload. Stop it with `Ctrl+C`.

## Validate before deployment

Run these commands from `DPS_WEBSITE/`:

```bash
# TypeScript validation
npm run type-check

# ESLint
npm run lint

# Unit tests
npm run test:unit

# Production static build
npm run build
```

The integration and security test scripts build the app before running their test suites:

```bash
npm run test:integration
npm run test:security
```

Run the combined test command with:

```bash
npm test
```

A successful production build creates the static website in `DPS_WEBSITE/out/`.

## Production build and local preview

This project uses Next.js static export. The configuration in `next.config.ts` includes:

- `output: "export"` — exports the site as static HTML, CSS, and JavaScript.
- `trailingSlash: true` — generates directory-style routes.
- `images.unoptimized: true` — avoids requiring a Next.js image-optimization server.
- Webpack for the production build through the `build` npm script.

Build the site:

```bash
npm ci
npm run build
```

Preview the generated static output locally:

```bash
npx --yes serve@14 out
```

Open the local URL printed by the command. The production output is static; do not run `next start` for this configuration. Next.js documents that `next start` is for a running Next.js server, while static export should be hosted by a static web server.

## Deploy to Render

The application is configured for static export. **The recommended Render setup is a Static Site**, because Render can serve the generated `out/` directory directly without starting a Node.js web server.

### Option A — Recommended: Render Static Site

Create a new Static Site in the [Render Dashboard](https://dashboard.render.com/):

1. Select **New + → Static Site**.
2. Connect the GitHub repository: `krk-90/dps-website`.
3. Select the deployment branch: `fix/turbopack-postcss-webpack` (or the branch you intend to deploy).
4. Set **Root Directory** to `DPS_WEBSITE`.
5. Configure the following values:

   | Setting | Value |
   | --- | --- |
   | Build Command | `npm ci && npm run build` |
   | Publish Directory | `out` |

6. Leave environment variables empty unless the application code or your deployment configuration requires them.
7. Create the Static Site and wait for the first deployment to finish.
8. Open the Render-provided URL and verify the home page, language switch, gallery routes, and contact links.

Because the root directory is `DPS_WEBSITE`, the publish directory is `out`, not `DPS_WEBSITE/out`.

### Option B — Existing Render Web Service

If you keep the existing Render **Web Service**, use the static-file server start script already defined in `DPS_WEBSITE/package.json`. Do not replace it with `next start`.

Configure the existing service as follows:

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Repository | `krk-90/dps-website` |
| Branch | `fix/turbopack-postcss-webpack` |
| Root Directory | `DPS_WEBSITE` |
| Build Command | `npm ci && npm run build` |
| Start Command | `npm start` |

The start script runs `npx --yes serve@14 out`, which serves the static export from the `out/` directory. The first start may need to download the `serve` package. A Static Site (Option A) is the cleaner long-term hosting choice for this project.

### Automatic deployments

When auto-deploy is enabled in Render, pushing a commit to the configured branch triggers a new deployment:

```bash
git add .
git commit -m "describe your change"
git push origin fix/turbopack-postcss-webpack
```

Render then installs dependencies, builds the static export, and publishes or serves the resulting output according to the service type.

### Deployment verification checklist

After every deployment, verify:

- [ ] Render reports the latest deployment as **Live**.
- [ ] The home page loads without a server or browser-console error.
- [ ] Refreshing a nested route works (for example, a gallery detail URL).
- [ ] English/Telugu navigation works.
- [ ] Gallery images and other public assets load.
- [ ] Phone, email, website, and map links open the expected apps or destinations.
- [ ] The deployed commit matches the commit you pushed.

If a deployment fails, open the failed deployment in Render and inspect both the **Build Logs** and **Runtime Logs**. A static-export build should produce the `out/` directory. If logs say that `next start` cannot be used with `output: "export"`, the service is using the wrong start command.

## Environment variables

No `.env.example` file is currently included in this repository. Do not add secrets to source control. If a future feature requires an API key or other secret:

1. Read it from an environment variable in the application.
2. Add only the variable name and a safe placeholder to a local `.env.example`.
3. Add the real value in the hosting provider's environment-variable settings.
4. Never commit real credentials, tokens, or private keys.

For a static export, values needed by browser-side code may be embedded into the generated output at build time. Never expose secret server credentials through client-side variables or static assets.

## Contributing

1. Create a feature branch from the deployment branch.
2. Make the change inside `DPS_WEBSITE/`.
3. Run type checking, linting, relevant tests, and a production build.
4. Open a pull request with a summary and screenshots for visible UI changes.
5. Deploy after review and verify the live site using the checklist above.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Build fails during dependency installation | Confirm the Node.js version and that `package-lock.json` is committed; use `npm ci`. |
| Tailwind/PostCSS build error | Keep the production build command as `npm run build`; the script uses `next build --webpack`. Inspect the complete build log for the first underlying error. |
| `next start` says static export is enabled | Do not use `next start`. Use Render Static Site with publish directory `out`, or the existing `npm start` static-file server command. |
| Render says the publish directory is missing | Confirm Root Directory is `DPS_WEBSITE`, build command is `npm ci && npm run build`, and publish directory is `out`. |
| Nested page returns 404 on refresh | Confirm the static host is publishing the full `out/` directory and the route was generated during build. |
| Changes do not appear | Confirm the deployment branch, latest commit SHA, and deployment status in Render. |

## License

No license is specified in this repository yet. All rights remain with the respective copyright holders unless a license is added.
