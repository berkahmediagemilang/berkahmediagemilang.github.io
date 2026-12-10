# Quick start

The shortest path from a fresh clone to a running site and a running docs site. For a fuller breakdown of each command, see [Local setup](/en/docs/guide-setup).

## At a glance

| Item | Value |
| --- | --- |
| Runtime | Node 22 (CI uses Node 22) |
| App URL | `http://localhost:5173` |
| Docs URL | VitePress dev server started by `npm run docs:dev` |
| Build output | `dist/` for the app, `docs/.vitepress/dist/` for the docs |

## Install and run

```bash
npm ci
npm run dev
```

Use `npm ci` from the repository root; it installs from `package-lock.json` and matches CI. Use `npm install` only when you intend to update the lockfile.

## Run the docs

```bash
npm run docs:dev
npm run docs:build
npm run docs:preview
```

The VitePress config is `docs/.vitepress/config.js`. Indonesian docs at the `docs/` root are served at `/`, English docs in `docs/en/` at `/en/`.

## Commands in one line

| Command | Action |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the app into `dist/` |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the app build |
| `npm run docs:dev` | Start the VitePress dev server |
| `npm run docs:build` | Build docs into `docs/.vitepress/dist/` |
| `npm run tunnel` | Expose port 5173 with ngrok |
| `npm run dev:classic` / `npm run build:classic` | Optional archived site under `classic/` |

:::tip
`classic/` is gitignored. The classic scripts and the build step in CI only apply when that folder exists locally. See [Deployment](/en/docs/deployment).
:::

## Next steps

- [Project structure](/en/docs/project-structure) — find a file.
- [Architecture](/en/docs/architecture) — understand routing before changing it.
- [Common tasks](/en/docs/how-to) — short recipes for everyday edits.
