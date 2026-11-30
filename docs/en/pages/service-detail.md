# Service detail page (`/services/:slug`)

Source: `src/pages/ServiceDetail.jsx`. Renders one entry from `src/data/services.js`.

## Lookup and fallback

`useParams()` supplies `slug`, which is passed to `getServiceBySlug(slug)`. An unknown slug returns `null` from that helper and the page renders `NotFound` instead. There is no separate error page for services.

## Sections

| Section | Content |
| --- | --- |
| Hero | `PageHero` with the service image, breadcrumb Home → Services → title, an eyebrow of "Service <number>", and the localized short description |
| Overview | Portrait image with a category chip, long overview text, and a checklist of deliverables |
| Back link | "All services" link to `/services` |
| CTA | Closing call to action linking to `/contact` |

## Localization

The component calls `localized(field, language)` for `title`, `text`, `category`, `overview`, and `deliverables`. Interface copy (labels, "Service", "Included", "All services", CTA text) comes from the `service-detail` locale bundles through `useStrings`.

## Known slugs

`event-planning`, `event-production-logistics`, `media-buying`, `digital-social-media-amplification`, `brand-activation`, and `talent-entertainment-management`. The same slugs are used by the cards on [Services](/en/pages/services) and on the [Home page](/en/pages/home).
