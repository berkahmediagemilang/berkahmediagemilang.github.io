# Event detail page (`/event/:slug`)

Source: `src/pages/EventDetail.jsx`. Renders one entry from `src/data/events.js`.

## Lookup and fallback

`useParams()` supplies `slug`, resolved with `getEventBySlug(slug)`. An unknown slug renders `NotFound`. The page also calls `getRelatedEvents(event.slug, 3)` for the related section.

## Sections

| Section | Content |
| --- | --- |
| Hero | `PageHero` using the event image; breadcrumb Home → Event → title; category eyebrow and localized description |
| Overview | Event photo, a fact card (date, place, category), long overview text, and a checklist of scope items |
| Guest stars | Three guest cards with photo, name, and localized role |
| Support by | Four partner cards on a dark background |
| Related events | Three other events chosen deterministically from the catalogue |
| CTA | Closing call to action linking to `/contact` |

## Localization

Titles, text, overview, scope, and category labels are `{ id, en, zh }` fields resolved with `localized()`. Dates use `formatEventDate(date, language)`, which formats ranges such as "19-24 August 2026" for Indonesian and English and a year/month/day form for Mandarin. Interface copy comes from the `event-detail` locale bundles.

:::warning
The `guestStars` and `support` entries in `src/data/events.js` are placeholders. Replace their names, roles, and photos with verified data before treating them as factual.
:::

## Related documentation

[Event](/en/pages/event) · [Home page](/en/pages/home)
