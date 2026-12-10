# Deployment

The application is published to GitHub Pages by a workflow on push to `main`, with manual `workflow_dispatch` as an option. The documentation is built separately and is not published.

## At a glance

| Item | Value |
| --- | --- |
| Workflow | `.github/workflows/deploy.yml` |
| Source | GitHub Actions, not a branch |
| App artifact | `dist/` |
| SPA fallback | `dist/404.html` copied from `index.html` |
| Live site | [berkahmediagemilang.github.io](https://berkahmediagemilang.github.io/) |

```mermaid
flowchart LR
  A["push to main / manual"] --> B["derive BASE_PATH"]
  B --> C["npm ci"]
  C --> D{"classic/ present?"}
  D -- yes --> E["build classic"]
  D -- no --> F["npm run build"]
  E --> F
  F --> G["copy index.html to 404.html"]
  G --> H["upload dist/"]
  H --> I["deploy-pages@v4"]
```

## Build job

The `build` job runs on `ubuntu-latest` with `contents: read`, `pages: write`, and `id-token: write`. A `pages` concurrency group with `cancel-in-progress: true` keeps only the latest run.

1. Checkout with `actions/checkout@v4`.
2. Derive `BASE_PATH` from `GITHUB_REPOSITORY`: a name ending in `.github.io` uses `/`; any other name uses `/<repo>/`.
3. Set up Node 22 with npm caching via `actions/setup-node@v4`.
4. Install with `npm ci`.
5. Build `classic/` only if that gitignored folder is present.
6. Build the app with `npm run build`; Vite reads `BASE_PATH`.
7. Copy `dist/index.html` to `dist/404.html` so deep links resolve as an SPA.
8. Upload `dist/` with `actions/upload-pages-artifact@v3`.

The `deploy` job depends on `build`, runs in the `github-pages` environment, and publishes with `actions/deploy-pages@v4`. Pages must be configured with **GitHub Actions** as the source.

## Documentation build

```bash
npm run docs:build
npm run docs:preview
```

VitePress uses `docs/.vitepress/config.js`, reads `docs/`, serves Indonesian at `/` and English at `/en/`, and writes `docs/.vitepress/dist/`.

:::warning
`docs/.vitepress/dist/` is a gitignored build artifact. It is not the `dist/` folder uploaded to Pages, and the deploy workflow does not build the docs.
:::

## Local production check

```bash
BASE_PATH=/bmg/ npm run build
npm run preview
```

Use a trailing slash to match the Pages path. See [Configuration](/en/docs/configuration) for the Vite settings that consume it, and [Troubleshooting](/en/docs/troubleshooting) if assets fail to load.
