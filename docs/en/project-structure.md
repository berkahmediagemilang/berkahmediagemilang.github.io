# Project structure

## Top-level layout

```text
project_BMG/
├── src/                     Application source
│   ├── app/router.jsx       Route definitions
│   ├── layouts/             MainLayout (header, outlet, footer)
│   ├── pages/               One component per route
│   ├── components/          Shared UI and chrome
│   ├── data/                Service and event catalogues, localization helper
│   ├── i18n/                Language provider, switcher, hooks, locale bundles
│   ├── assets/css/          Design tokens and component stylesheets
│   ├── index.css            Tailwind entry point and import order
│   └── main.jsx             React root
├── public/                  Static files (logo, favicon, legacy HTML)
├── docs/id/                 Indonesian documentation (default locale)
├── docs/en/                 English documentation (served at /en/)
├── rspress.config.ts        Rspress configuration
├── vite.config.js           Vite configuration
├── index.html               HTML shell and metadata
└── .github/workflows/       GitHub Pages deployment workflow
```

## Source folders

| Folder | Contents |
| --- | --- |
| `src/app/` | `router.jsx`, which defines every route and the lazy page imports |
| `src/layouts/` | `MainLayout.jsx`: skip link, header, `Suspense` outlet, footer, scroll handling |
| `src/pages/` | Home, AboutUs, OurTeam, Services, ServiceDetail, Event, EventDetail, Compare, Contact, Help, FAQ, PrivacyPolicy, TermsCondition, NotFound |
| `src/components/` | `ui.jsx`, `SiteChrome.jsx`, `Footer.jsx`, `AnimatedCounter.jsx`, `ProcessStepper.jsx`, `RouteFallback.jsx` |
| `src/data/` | `services.js`, `events.js`, `localized.js`; the `event/` subfolder only holds a `.gitkeep` |
| `src/i18n/` | `language.js`, `LanguageProvider.jsx`, `LanguageSwitcher.jsx`, `useStrings.js`, and `locale/{id,en,zh}/` |
| `src/assets/css/` | `tokens.css`, `base.css`, `layout.css`, `typography.css`, `controls.css`, `surfaces.css`, `fallback.css`, `process.css`, `motion.css`, `docs.css`, `help.css`, `faq.css`, `chrome.css`, `animations.css` |

Each locale folder contains 15 bundles: about-us, common, compare, contact, event, event-detail, faq, help, home, not-found, our-team, privacy, service-detail, services, and terms.

## Documentation and archive

`docs/id/` and `docs/en/` mirror the same page names. Rspress serves the Indonesian files at the root and the English files under `/en/`; see [Configuration](/en/configuration).

The `classic/` folder is deliberately gitignored. It preserves the pre-redesign build and is not part of the committed source tree. The deployment workflow can still build it when the folder is present locally. The [Compare](/en/pages/compare) page displays it side by side with the current site.

## Finding a page

Start from the route table in [Architecture](/en/architecture), then open the matching file in `src/pages/`. Each page has a corresponding note under [Pages](/en/pages/home).
