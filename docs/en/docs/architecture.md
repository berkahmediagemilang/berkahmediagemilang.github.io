# Architecture

The application is a client-rendered React site with lazy routes, a shared layout, locale bundles, and two catalogue files. This page is the map a developer needs before changing routing or shared behaviour.

## At a glance

| Layer | Where | Role |
| --- | --- | --- |
| Entry | `src/main.jsx` | StrictMode, language provider, router |
| Routes | `src/app/router.jsx` | `createBrowserRouter`, lazy pages, redirect |
| Layout | `src/layouts/MainLayout.jsx` | Header, `Suspense` outlet, footer, scroll handling |
| Copy | `src/i18n/locale/{id,en,zh}/` | 15 bundles per language |
| Data | `src/data/` | Services and events catalogues |

```mermaid
flowchart TD
  A["src/main.jsx<br/>StrictMode"] --> B["LanguageProvider<br/>bmg-language"]
  B --> C["RouterProvider<br/>basename from BASE_URL"]
  C --> D["MainLayout<br/>header · Suspense · footer"]
  D --> E["lazy page chunk"]
  E --> F["useStrings(locale bundle)"]
  E --> G["localized(field, language)"]
  G --> H["services.js / events.js"]
```

## Entry point

`src/main.jsx` mounts the app in `StrictMode`, wraps `RouterProvider` in `LanguageProvider`, and imports `src/index.css`.

```jsx
<StrictMode>
  <LanguageProvider>
    <RouterProvider router={router} />
  </LanguageProvider>
</StrictMode>
```

## Routes

`createBrowserRouter` uses a `basename` derived from `import.meta.env.BASE_URL` with trailing slashes removed: `/` locally, `/<repo>/` for a project-site build.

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

Every component route uses `lazy(() => import('@/pages/...'))`, so each page is its own chunk. The redirect is the only route without a lazy component. See the [Pages reference](/en/pages/) for what each screen contains.

## Layout and data

`MainLayout` renders a skip link, the site header, a `<main>` with `Suspense` around the `Outlet`, and the footer. Header and footer copy come from the shared `common` bundle, not from individual pages. A location effect scrolls to a hash target or back to the top.

- `src/data/services.js` — six services plus `getServiceBySlug()`.
- `src/data/events.js` — fifteen events, `categoryLabels`, `formatEventDate()`, `sortEventsByDateDesc()`, `getRelatedEvents()`, and `getEventBySlug()`.
- Detail pages render `NotFound` for an unknown slug.

Language selection is described in [Multilanguage](/en/docs/multilanguage); animation is described in [Motion](/en/docs/motion).

:::warning
The `guestStars` and `support` arrays in the event data are placeholders. Do not present their names, roles, or photos as verified information.
:::
