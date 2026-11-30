# Help (`/help`)

A small support hub. It has no image in its `PageHero` and points visitors to three destinations rather than offering a form of its own.

## What you can find

| Tile | Destination | Icon |
| --- | --- | --- |
| Contact | `/contact` | Headset |
| Privacy | `/privacy` | ShieldCheck |
| FAQ | `/faq` | MessageCircleQuestion |

A hint line with a `LifeBuoy` icon sits above the tiles. Each tile shows a title, short description, and call-to-action cue. Everything except the icons is read from the locale bundle.

## Where it links

- [Contact](/en/pages/contact) to ask the team directly.
- [FAQ](/en/pages/faq) for common answers.
- [Privacy policy](/en/pages/privacy) for data questions.

## Draft or limitation

The page is static: no forms, filters, or network requests. All tiles are router links, so navigation stays inside the single-page application.

**For maintainers**

- **Route:** `/help` → `src/pages/Help.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `help` bundle via `useStrings({ id, en, zh })`; icons are keyed by tile name.
- **Data:** none; tile destinations are local constants in the component.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
