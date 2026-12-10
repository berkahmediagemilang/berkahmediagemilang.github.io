# Configuration

All app commands live in `package.json`; docs settings live in `docs/.vitepress/config.js`. This page records what each setting does, not how to run the common commands — see [Quick start](/en/docs/quick-start) for that.

## Scripts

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
| `docs:dev` / `docs:build` / `docs:preview` | `vitepress dev|build|preview docs` |

## Dependencies at a glance

| Package | Declared |
| --- | --- |
| `react`, `react-dom` | `^19.2.8` |
| `react-router-dom` | `^7.18.5` |
| `vite` | `^8.3.0` |
| `tailwindcss`, `@tailwindcss/vite` | `^4.3.5` |
| `@vitejs/plugin-react` | `^6.1.1` |
| `oxlint` | `^1.81.0` |
| `motion` | `^14.10.1` |
| `lucide-react`, `simple-icons` | `^1.70.0`, `^16.37.0` |
| `react-phone-number-input`, `react-countup`, `react-fast-marquee` | `^3.4.18`, `^6.5.3`, `^1.6.5` |
| `vitepress`, `vitepress-plugin-mermaid`, `mermaid` | `^1.6.4`, `^2.0.17`, `^11.17.2` |

`postcss` and `autoprefixer` are installed but unused: the project has no PostCSS configuration.

## Vite

`vite.config.js` exports `defineConfig` with `base: process.env.BASE_PATH || '/'`, the `react()` and `tailwindcss()` plugins, an `@` alias to `src/`, and ngrok domains in `server.allowedHosts` and `preview.allowedHosts`.

Rolldown code splitting defines six vendor groups. Higher priority wins when rules overlap; per-page `React.lazy()` chunks remain separate.

| Group | Priority | Matches |
| --- | --- | --- |
| `vendor/react` | 40 | react, react-dom, react-router, react-router-dom, scheduler |
| `vendor/phone` | 37 | react-phone-number-input, libphonenumber-js, input-format, classnames |
| `vendor/motion` | 30 | motion, motion-dom, motion-utils, framer-motion |
| `vendor/widgets` | 25 | react-fast-marquee, react-countup |
| `vendor/icons` | 20 | lucide-react, simple-icons |
| `vendor/shared` | 10 | remaining `node_modules` packages |

## HTML metadata

`index.html` sets `<html lang="id" data-type="service">`, the title `BMG | Berkah Media Gemilang`, a description, theme color `#0b1220`, favicon, OG image, and a `summary_large_image` Twitter card. Inter and Sora load from Google Fonts. No per-route title or description is injected at runtime.

## VitePress

`docs/.vitepress/config.js` points VitePress at `docs/`, with `lang: 'id'`, two locales (`id`, `en`), the Mermaid plugin, and `outDir: 'docs/.vitepress/dist'`. English internal links use the `/en/` prefix. The docs are not published by the Pages workflow; see [Deployment](/en/docs/deployment).
