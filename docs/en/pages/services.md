# Services (`/services`)

The service catalogue. It lists the six shared services and explains the working approach as an alternating timeline. The page opens with a `PageHero` using a Home → Services breadcrumb.

## What you can find

| # | Slug | Category |
| --- | --- | --- |
| 01 | `event-planning` | Planning |
| 02 | `event-production-logistics` | Production |
| 03 | `media-buying` | Media |
| 04 | `digital-social-media-amplification` | Digital |
| 05 | `brand-activation` | Activation |
| 06 | `talent-entertainment-management` | Talent |

Each card shows an image, category chip, number, localized title and description, and a "Learn more" cue. The approach section presents six numbered steps and reveals them with `useInView`, skipping the reveal for reduced-motion visitors.

## Where it links

- [Service detail](/en/pages/service-detail) from every card.
- [Contact](/en/pages/contact) from the closing CTA.
- [Home](/en/pages/home) through the breadcrumb.

## Draft or limitation

The timeline icons are assigned by index in the component; the locale owns only the wording. Catalogue fields are `{ id, en, zh }` objects resolved at render time.

**For maintainers**

- **Route:** `/services` → `src/pages/Services.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `services` bundle via `useStrings({ id, en, zh })`.
- **Data:** `services` array from `src/data/services.js`, resolved with `localized(field, language)`.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
