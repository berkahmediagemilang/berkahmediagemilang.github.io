# Troubleshooting

A short guide to the failures that come up in this repository. Check the build settings before changing application code.

## At a glance

| Symptom | Likely cause | First check |
| --- | --- | --- |
| Deep link shows a 404 on Pages | SPA fallback missing | Workflow must copy `index.html` to `404.html` |
| Assets load from the wrong path | Wrong `BASE_PATH` | Repo name determines `/` or `/<repo>/` |
| Language switch does not stick | Stored value rejected | Only `en` and `zh` are accepted; anything else falls back to `id` |
| Some text appears in Indonesian | Missing translation | `useStrings()` and `localized()` fall back to `id` |
| Compare frames show a 404 | `classic/` is gitignored | The archive is not built on CI |
| Docs link ends in 404 | Old pre-restructure link | English internal links must start with `/en/` |
| Lint or build fails locally | Environment drift | `npm ci`, then `npm run lint` and `npm run build` |

## Base path and deep links

`vite.config.js` uses `process.env.BASE_PATH || '/'`. The workflow derives it from the repository name, and the router strips trailing slashes before using it as a `basename`. Reproduce a project-site build with:

```bash
BASE_PATH=/bmg/ npm run build
npm run preview
```

For a live 404 on a deep link, confirm the workflow step `cp dist/index.html dist/404.html` ran and that `dist/` was the uploaded artifact. See [Deployment](/en/docs/deployment).

## Language and copy

`LanguageProvider` reads the `bmg-language` key from localStorage on mount. Only `en` and `zh` are accepted; every other value becomes `id`. If a page still shows Indonesian text, the active language bundle may be missing that key — `useStrings()` and `localized()` both return the Indonesian value as a fallback. Add the key to all three locale folders. See [Multilanguage](/en/docs/multilanguage).

## Loading and archive

Pages are lazy chunks, so a brief loading fallback on navigation is expected; `MainLayout` wraps the outlet in `Suspense`. The [Compare](/en/pages/compare) page needs a built `classic/` archive. Because that folder is gitignored, its frames normally show the Pages 404 response in production.

:::info
There is no `test` script in `package.json`. Local verification is `npm run lint`, `npm run build`, and `npm run docs:build`; CI adds the Pages deployment check on push to `main`.
:::
