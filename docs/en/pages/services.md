# Services page (`/services`)

Source: `src/pages/Services.jsx`. Lists the shared service catalogue and describes the working approach.

## Service catalogue

Cards are generated from `services` in `src/data/services.js`. Each card links to `/services/${service.slug}` and shows an image, category chip, number, localized title, short description, and a "Learn more" cue.

| # | Slug | Category |
| --- | --- | --- |
| 01 | `event-planning` | Planning |
| 02 | `event-production-logistics` | Production |
| 03 | `media-buying` | Media |
| 04 | `digital-social-media-amplification` | Digital |
| 05 | `brand-activation` | Activation |
| 06 | `talent-entertainment-management` | Talent |

All catalogue fields are `{ id, en, zh }` objects resolved with `localized(field, language)` from `src/data/localized.js`.

## Approach section

A dark section presents six numbered steps as an alternating timeline. The timeline uses `useInView(timelineRef, { once: true, amount: 0.2 })` from `motion/react`; a `useReducedMotion()` check reveals the timeline immediately when the visitor prefers reduced motion. Icons are assigned by index from a local `stepIcons` array.

## Remaining sections

The page opens with `PageHero` (Home → Services breadcrumb) and ends with a CTA to `/contact`. Section copy comes from the `services` locale bundles.

## Related documentation

[Service detail](/en/pages/service-detail) · [Home page](/en/pages/home) · [Motion & animation](/en/features/motion)
