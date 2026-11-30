# Configuration

## Scripts

All commands are declared in `package.json`. See [Getting started](/en/getting-started) for the run workflow.

| Script | Command |
| --- | --- |
| `dev` | `vite` |
| `dev:classic` | `vite --config classic/vite.config.js` |
| `tunnel` | `ngrok http 5173` |
| `build` | `vite build` |
| `build:classic` | `vite build --config classic/vite.config.js` |
| `build:all` | `npm run build:classic && npm run build` |
| `lint` | `oxlint` |
| `preview` | `vite preview` |
| `docs:dev` | `rspress dev docs` |
| `docs:build` | `rspress build docs` |
| `docs:preview` | `rspress preview docs` |

## Dependencies

Declared versions are shown below; resolved versions from the current lockfile are listed in parentheses where they differ.

| Package | Declared | Resolved |
| --- | --- | --- |
| `react` | `^19.2.8` | 19.3.0 |
| `react-dom` | `^19.2.8` | 19.3.0 |
| `react-router-dom` | `^7.18.5` | 7.18.5 |
| `vite` | `^8.3.0` | 8.3.4 |
| `tailwindcss` | `^4.3.5` | — |
| `@tailwindcss/vite` | `^4.3.5` | — |
| `@vitejs/plugin-react` | `^6.1.1` | — |
| `oxlint` | `^1.81.0` | 1.87.0 |
| `lucide-react` | `^1.70.0` | — |
| `motion` | `^14.10.1` | — |
| `simple-icons` | `^16.37.0` | — |
| `react-phone-number-input` | `^3.4.18` | — |
| `react-countup` | `^6.5.3` | — |
| `react-fast-marquee` | `^1.6.5` | — |
| `@rspress/core` | `^2.1.5` | 2.1.5 |

`postcss` (`^8.5.32`) and `autoprefixer` (`^10.6.2`) are installed but not used: there is no PostCSS configuration in the project.

## Vite configuration

`vite.config.js` exports `defineConfig` with:

- `base`: `process.env.BASE_PATH || '/'`. The deployment workflow sets `BASE_PATH` for Pages; see [Deployment](/en/deployment).
- `plugins`: `react()` followed by `tailwindcss()`.
- `resolve.alias`: `@` maps to `src/`.
- `server.allowedHosts` and `preview.allowedHosts`: a shared list of ngrok domains (`.ngrok-free.app`, `.ngrok-free.dev`, `.ngrok.app`, `.ngrok.dev`, `.ngrok.io`). A leading dot matches the domain and its subdomains.

### Code splitting

`build.rolldownOptions.output.codeSplitting.groups` defines six vendor groups. Group names are paths, so each library lands in its own folder. Higher priorities win when tests overlap.

| Group | Priority | Matches |
| --- | --- | --- |
| `vendor/react` | 40 | react, react-dom, react-router, react-router-dom, scheduler |
| `vendor/phone` | 37 | react-phone-number-input, libphonenumber-js, input-format, classnames |
| `vendor/motion` | 30 | motion, motion-dom, motion-utils, framer-motion |
| `vendor/widgets` | 25 | react-fast-marquee, react-countup |
| `vendor/icons` | 20 | lucide-react, simple-icons |
| `vendor/shared` | 10 | all remaining `node_modules` packages |

Per-page chunks produced by `React.lazy()` are left separate from these groups.

## HTML metadata

`index.html` sets `<html lang="id" data-type="service">` and includes:

| Item | Value |
| --- | --- |
| Favicon | `/favicon.ico` (`image/x-icon`) |
| Theme color | `#0b1220` |
| `page-type` / `site-kind` | `service` / `other` |
| Title | `BMG | Berkah Media Gemilang` |
| OG image | An Unsplash event photograph |
| Twitter card | `summary_large_image` |

Google Fonts preconnects load Inter (400/500/600/700) and Sora (600/700/800).

## Rspress configuration

`rspress.config.ts` sits at the project root and points Rspress at the `docs/` directory. Indonesian files in `docs/id/` are the default locale and are served without a prefix; `docs/en/` is served under `/en/`; the build output directory is `doc_build/`. All internal links in the English locale use the `/en/` prefix.
