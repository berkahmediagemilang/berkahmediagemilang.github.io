# Event detail (`/event/:slug`)

One event record from the shared catalogue, with a fact card, scope checklist, guest and partner sections, and three related events. An unknown slug renders the Not Found page.

## What you can find

| Section | Content |
| --- | --- |
| Hero | `PageHero` with the event image, category eyebrow, and localized description |
| Overview | Photo, fact card (date, place, category), long text, scope checklist |
| Guest stars | Three guest cards with photo, name, and role |
| Support by | Four partner cards on a dark background |
| Related events | Three other events chosen deterministically from the catalogue |
| CTA | Link to Contact |

## Where it links

- [Event](/en/pages/event) through the breadcrumb and related cards.
- [Contact](/en/pages/contact) from the closing CTA.
- [Home](/en/pages/home) through the breadcrumb's first step.

## Draft or limitation

The `guestStars` and `support` entries in the event data are placeholders. Their names, roles, and photos should not be treated as verified facts until replaced with real data.

**For maintainers**

- **Route:** `/event/:slug` → `src/pages/EventDetail.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `event-detail` bundle for labels; record text comes from locale fields.
- **Data:** `getEventBySlug()`, `getRelatedEvents()`, `formatEventDate()` from `src/data/events.js`.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
