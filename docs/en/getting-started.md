# Getting started

## Prerequisites

| Tool | Version used here |
| --- | --- |
| Node.js | 22 (local install: v22.20.0) |
| npm | 10.9.3 |
| CI runner | `ubuntu-latest` with Node 22 |

Rspress requires Node `^20.19 || >=22.12`, so Node 22 satisfies both the application and documentation toolchains.

## Install dependencies

From the repository root:

```bash
npm ci
```

`npm ci` installs from `package-lock.json` and is the command used in CI. Use `npm install` only when you intentionally change or regenerate the lockfile.

## Run the site

```bash
npm run dev
```

This starts the Vite dev server on port 5173. To expose the local server through an ngrok tunnel, run `npm run tunnel` (`ngrok http 5173`) in a second terminal. The Vite config allows the standard ngrok domains as hosts.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run dev:classic` | Start the archived classic site from `classic/vite.config.js` |
| `npm run tunnel` | Expose port 5173 with ngrok |
| `npm run build` | Build the current site into `dist/` |
| `npm run build:classic` | Build the archived classic site |
| `npm run build:all` | Build classic first, then the current site |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build locally |
| `npm run docs:dev` | Start the Rspress dev server for `docs/` |
| `npm run docs:build` | Build the documentation |
| `npm run docs:preview` | Preview the built documentation |

:::tip
`classic/` is a gitignored archive of the pre-redesign site. It is optional: the build pipeline detects the folder and only builds it when it exists. See [Deployment](/en/deployment).
:::

## Documentation workflow

```bash
npm run docs:dev      # write and preview docs locally
npm run docs:build    # produce the static documentation site
npm run docs:preview  # inspect the built output
```

The Rspress config is `rspress.config.ts` at the project root. Indonesian documentation in `docs/id/` is served without a prefix; English documentation in `docs/en/` is served under `/en/`. The build output goes to `doc_build/`.

## Next steps

- Read [Project structure](/en/project-structure) to find a file.
- Read [Architecture](/en/architecture) before changing routing or shared systems.
