# Deployment

## GitHub Pages workflow

`.github/workflows/deploy.yml` runs on every push to `main` and can also be triggered manually with `workflow_dispatch`. It declares `contents: read`, `pages: write`, and `id-token: write` permissions, and uses a `pages` concurrency group with `cancel-in-progress: true` so the latest run wins.

## Build job

The `build` job runs on `ubuntu-latest` and performs these steps in order:

1. **Checkout** with `actions/checkout@v4`.
2. **Derive `BASE_PATH`** from `GITHUB_REPOSITORY`. A repository name ending in `.github.io` uses `/`; any other name uses `/<repo>/`. This value is written to `$GITHUB_ENV`.
3. **Setup Node.js** with `actions/setup-node@v4`, Node 22, and npm caching.
4. **Install dependencies** with `npm ci`.
5. **Build the classic archive**, only if `classic/` exists. Since that folder is gitignored, this step is normally skipped in CI.
6. **Build the main site** with `npm run build`. Vite reads `BASE_PATH` to set the asset base.
7. **SPA fallback** with `cp dist/index.html dist/404.html`, so deep links such as `/<repo>/about-us` resolve.
8. **Setup Pages** with `actions/configure-pages@v5`.
9. **Upload artifact** with `actions/upload-pages-artifact@v3`, using `dist` as the path.

## Deploy job

The `deploy` job depends on `build`, runs in the `github-pages` environment, and publishes with `actions/deploy-pages@v4`. The Pages source must be set to **GitHub Actions** in the repository settings; deploying from a branch is not used.

The production site is available at [berkahmediagemilang.github.io](https://berkahmediagemilang.github.io/).

## Documentation build

The documentation is not part of the Pages workflow. Build and inspect it locally with:

```bash
npm run docs:build
npm run docs:preview
```

`npm run docs:dev` starts the Rspress dev server while writing. The config is `rspress.config.ts` at the project root, the source is `docs/`, and the static output is written to `doc_build/`. Indonesian locales are served without a prefix and English locales under `/en/`.

:::warning
`doc_build/` is a build artifact. Do not commit it, and do not confuse it with `dist/`, which holds the application build uploaded to Pages.
:::

## Local production check

```bash
BASE_PATH=/bmg/ npm run build
npm run preview
```

Use a trailing slash in `BASE_PATH` to match the Pages path. See [Configuration](/en/configuration) for the Vite settings that consume it.
