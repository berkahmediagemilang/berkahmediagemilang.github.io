# Local setup

A complete setup for developing the application and its documentation. If you only need the two main commands, use [Quick start](/en/docs/quick-start).

## At a glance

| Need | Command or setting |
| --- | --- |
| Node | 22 in CI; VitePress and Vite 8 require `^20.19 || >=22.12` |
| Install | `npm ci` |
| App | `npm run dev` |
| Docs | `npm run docs:dev` |
| Quality checks | `npm run lint`, `npm run build`, `npm run docs:build` |

## 1. Install dependencies

```bash
npm ci
```

`npm ci` is the CI command and keeps `package-lock.json` authoritative. Switch to `npm install` only when adding or upgrading packages.

## 2. Run the application

```bash
npm run dev
```

Vite serves on port 5173 with the `@` alias pointing at `src/`. To share the local server, run `npm run tunnel` in a second terminal; it starts `ngrok http 5173`. The Vite config allows the standard ngrok domains through `allowedHosts`.

## 3. Run the documentation

```bash
npm run docs:dev
```

VitePress reads `docs/`, serves Indonesian at `/` and English at `/en/`, and writes the static build to `docs/.vitepress/dist/`. The output is a build artifact and is gitignored.

## 4. Verify a change

```bash
npm run lint
npm run build
npm run docs:build
```

To reproduce a GitHub Pages path locally, build with a trailing slash:

```bash
BASE_PATH=/bmg/ npm run build
npm run preview
```

:::warning
The archived `classic/` site is gitignored and optional. `npm run dev:classic`, `npm run build:classic`, and `npm run build:all` only work when you have that folder locally.
:::

## Next steps

- [Common tasks](/en/docs/how-to)
- [Contributing](/en/docs/guide-contributing)
