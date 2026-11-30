# Architecture

## Entry point

`src/main.jsx` mounts the application in `StrictMode`. It wraps `RouterProvider` in `LanguageProvider` and imports `src/index.css`.

```jsx
<StrictMode>
  <LanguageProvider>
    <RouterProvider router={router} />
  </LanguageProvider>
</StrictMode>
```

## Routing

`src/app/router.jsx` uses `createBrowserRouter`. The `basename` comes from `import.meta.env.BASE_URL`, with trailing slashes removed: `/` during local development and, for example, `/bmg/` on GitHub Pages.

| Path | Component |
| --- | --- |
| `/` | `Home` |
| `/about-us` | `AboutUs` |
| `/about-us/our-team` | `OurTeam` |
| `/services` | `Services` |
| `/services/:slug` | `ServiceDetail` |
| `/event` | `Event` |
| `/event/:slug` | `EventDetail` |
| `/portfolio` | `<Navigate to="/event" replace />` |
| `/contact` | `Contact` |
| `/privacy` | `PrivacyPolicy` |
| `/terms` | `TermsCondition` |
| `/help` | `Help` |
| `/faq` | `FAQ` |
| `/bandingkan` | `Compare` |
| `*` | `NotFound` |

Every component route is declared as `Component: lazy(() => import('@/pages/...'))`, so each page is fetched as its own chunk. The redirect is the only route without a lazy component.

## Layout

`MainLayout` is the parent route element. It renders a skip link, `SiteHeader`, a `<main>` element with `Suspense` around the `Outlet`, and the `Footer`. A location effect scrolls to a hash target when present and otherwise to the top of the page.

Pages do not own the global navigation. Header and footer content comes from `SiteChrome.jsx` and `Footer.jsx`, with copy from the `common` locale bundle.

## Language flow

`LanguageProvider` reads `bmg-language` from localStorage, accepting only `en` and `zh`; anything else falls back to `id`. It writes the active code to `document.documentElement.lang` and back to localStorage.

Pages import their own three locale bundles and call `useStrings({ id, en, zh })`, which returns `bundle[language] ?? bundle.id`. Because the import lives in the page module, translated strings are included in that page's chunk rather than the entry bundle. Catalogue content from `src/data/` is localized at render time with `localized(field, language)` from `src/data/localized.js`. See [Multilanguage](/en/features/multilanguage).

## Shared components

`src/components/ui.jsx` provides `Wrap`, `Eyebrow`, `ButtonLink`, `SectionHead`, `PageHero`, and `Logo`. These supply the repeated structural classes (`.wrap`, `.section-head`, `.page-hero`, `.breadcrumb`, `.display-2`, `.h2`, `.lead`) described in [Styling](/en/styling). `Logo` uses `/bmg-logo.jpg` from `public/`.

## Data layer

- `src/data/services.js` exports six services with `slug`, `number`, `image`, and localized fields, plus `getServiceBySlug()`.
- `src/data/events.js` exports fifteen events, `categoryLabels`, `formatEventDate()`, `sortEventsByDateDesc()`, `getRelatedEvents()`, and `getEventBySlug()`.
- Detail pages render `NotFound` when a slug is unknown.

The `guestStars` and `support` arrays in the event data are placeholder entries intended to be replaced with real names, roles, and photos.

## Motion

Animation is handled with `motion/react` hooks and components, CSS keyframes, and `IntersectionObserver` timelines. There is no global reveal hook in the current source; the older hook exists only in the gitignored `classic/` archive. See [Motion & animation](/en/features/motion).
