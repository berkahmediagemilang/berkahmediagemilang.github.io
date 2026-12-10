# Project structure

This page locates files. It describes the committed source tree only; the archived `classic/` site is gitignored.

## At a glance

```text
.
├── src/                     Application source
│   ├── app/router.jsx       Route definitions
│   ├── layouts/             MainLayout (header, outlet, footer)
│   ├── pages/               One component per route
│   ├── components/          Shared UI and chrome
│   ├── data/                Catalogues and localization helper
│   ├── i18n/                Provider, switcher, hooks, 15 bundles per locale
│   ├── assets/css/          Tokens and per-domain stylesheets
│   ├── index.css            Tailwind entry and import order
│   └── main.jsx             React root
├── public/                  Static files (logo, favicon, legacy HTML)
├── docs/                    Indonesian docs at the root, served at /
├── docs/en/                 English docs, served at /en/
├── docs/.vitepress/config.js Docs configuration
├── vite.config.js           App configuration
└── .github/workflows/       Pages deployment workflow
```

## Source folders

| Folder | Contents |
| --- | --- |
| `src/app/` | `router.jsx`, with every route and its lazy import |
| `src/layouts/` | `MainLayout.jsx`: skip link, header, `Suspense` outlet, footer, scroll handling |
| `src/pages/` | Home, AboutUs, OurTeam, Services, ServiceDetail, Event, EventDetail, Compare, Contact, Help, FAQ, PrivacyPolicy, TermsCondition, NotFound |
| `src/components/` | `ui.jsx`, `SiteChrome.jsx`, `Footer.jsx`, `AnimatedCounter.jsx`, `ProcessStepper.jsx`, `RouteFallback.jsx` |
| `src/data/` | `services.js`, `events.js`, `localized.js`; `event/` only holds a `.gitkeep` |
| `src/i18n/` | `language.js`, `LanguageProvider.jsx`, `LanguageSwitcher.jsx`, `useStrings.js`, `locale/{id,en,zh}/` |
| `src/assets/css/` | Tokens, base, layout, typography, controls, surfaces, fallback, process, motion, docs, help, faq, chrome, animations |

Each locale folder has 15 bundles: about-us, common, compare, contact, event, event-detail, faq, help, home, not-found, our-team, privacy, service-detail, services, and terms.

## Documentation layout

| Folder | Audience |
| --- | --- |
| `docs/en/for-everyone/` | General readers; no code |
| `docs/en/docs/` | Developers working on the code |
| `docs/en/pages/` | One note per application route |
| `docs/en/changelog/` | Recent development work |

Indonesian files at the `docs/` root mirror the same structure. Indonesian is served without a prefix and English under `/en/`; see [Configuration](/en/docs/configuration).

:::info
The `classic/` archive is intentionally gitignored. The deploy workflow builds it only when it exists locally, and the [Compare](/en/pages/compare) page shows it beside the current site.
:::

## Finding a page

Start from the route table in [Architecture](/en/docs/architecture), then open the file in `src/pages/`. For copy and data ownership, use the matching note in [Pages](/en/pages/).
