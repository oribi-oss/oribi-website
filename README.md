# Oribi website

This repository contains the documentation and interactive examples for [Oribi](https://github.com/samhoon000/Oribi), a Python library that generates analytical context from pandas DataFrames. The dataset explorer pairs four reproducible datasets with their precomputed summaries, Markdown reports, JSON exports, and compact AI context.

## Run locally

Install Node.js 22.12 or newer, then run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Run `npm run check` for TypeScript diagnostics.

## Repository guide

- [Website pages](src/pages/) contain the overview, examples, documentation, community, and changelog routes.
- [Documentation content](src/data/documentation.ts) supplies the topic pages.
- [Example generator](scripts/generate_examples.py) produces the data used by the explorer.
- [Design notes](DESIGN-NOTES.md) document the visual direction. [Screenshots](screenshots/) show the desktop and mobile layouts.

## Build and deploy

The [public website](https://oribi-oss.github.io/oribi-website/) deploys through GitHub Actions on pushes to `main`. The Pages workflow reads the site's origin and project path from GitHub.

For other static hosts, set `SITE_URL` to the public HTTPS origin and set `SITE_BASE` if the site lives under a subpath. Run `npm run build` and publish the contents of `dist` with directory index support. Use `npm run preview` to inspect the build locally.

## Verify
Serve dist on port 4322 or set TEST_URL to a local preview. Run `npx playwright-core install chromium` or set CHROMIUM_PATH to an existing Chromium executable. Run `npm test` for browser checks and screenshots.

## Update the library reference
The four synthetic examples use published Oribi 0.3.0. Install pandas 3.0.6 and oribi 0.3.0 in a Python 3.14 environment, then run `python scripts/generate_examples.py`. For a new release update the version and revision in the generator, regenerate the fixtures, and review every interpretation against its evidence. Update src/data/documentation.ts and the changelog and community routes against upstream. Check the license and branding for changes. Build and rerun verification before publication. DESIGN-NOTES.md records the visual references and rationale.
