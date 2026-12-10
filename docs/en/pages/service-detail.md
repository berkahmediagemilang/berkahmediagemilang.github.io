# Service detail (`/services/:slug`)

One service record rendered from the shared catalogue. The slug comes from the URL; an unknown slug shows the Not Found page instead of an error screen.

## What you can find

- A `PageHero` with the service image, a Home → Services → title breadcrumb, an eyebrow of "Service `<number>`", and the short description.
- An overview with a portrait image, category chip, long text, and a checklist of deliverables.
- An "All services" back link and a closing CTA to Contact.

## Where it links

- [Services](/en/pages/services) through the breadcrumb and the back link.
- [Contact](/en/pages/contact) from the closing CTA.
- [Home](/en/pages/home) through the breadcrumb's first step.

## Known slugs

`event-planning`, `event-production-logistics`, `media-buying`, `digital-social-media-amplification`, `brand-activation`, and `talent-entertainment-management`. These match the cards on Services and Home.

**For maintainers**

- **Route:** `/services/:slug` → `src/pages/ServiceDetail.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `service-detail` bundle for interface labels; record text comes from locale fields.
- **Data:** `getServiceBySlug(slug)` from `src/data/services.js`; unknown slug renders `NotFound`.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
