# Contributing

This is the handoff checklist for changing the BMG website. It assumes you have already read [Quick start](/en/docs/quick-start) and the relevant page in [Pages](/en/pages/).

## Before you start

| Change | Read first |
| --- | --- |
| Route or navigation | [Architecture](/en/docs/architecture) |
| New service or event | [Common tasks](/en/docs/how-to) |
| Translated copy | [Multilanguage](/en/docs/multilanguage) |
| Visual or spacing change | [Design system](/en/docs/design-system) |
| Build or deploy change | [Configuration](/en/docs/configuration) · [Deployment](/en/docs/deployment) |

## Change checklist

- Keep page copy in step across `id`, `en`, and `zh`; `useStrings()` and `localized()` fall back to Indonesian.
- Update the matching note under [Pages](/en/pages/) when a route, its copy source, or its data source changes.
- Use the `/en/` prefix for English docs links; the unprefixed root belongs to Indonesian.
- Leave `dist/` and `docs/.vitepress/dist/` out of commits — both are build artifacts.
- Replace placeholder guest and partner details in event data only with verified information.

## Verify locally

```bash
npm run lint
npm run build
npm run docs:build
```

A production-like build can be checked with `BASE_PATH=/bmg/ npm run build` followed by `npm run preview`. See [Local setup](/en/docs/guide-setup) for the full command list.

## After the change

A push to `main` triggers the Pages workflow. The docs are not deployed by that workflow. Recent commits are recorded in the [Changelog](/en/changelog/).

:::warning
Do not commit the gitignored `classic/` archive or build output. The deployment workflow builds `classic/` only when that folder exists locally.
:::
