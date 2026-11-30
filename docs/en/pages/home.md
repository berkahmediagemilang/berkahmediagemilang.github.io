# Home page (`/`)

Source: `src/pages/Home.jsx`. This is the index route, loaded as its own lazy chunk. It has no `PageHero`; the hero is part of the page itself.

## Sections

| Section | Content |
| --- | --- |
| Hero | Large headline, lead copy, "Explore Events" and "Contact Us" buttons, and three key figures |
| About | Company introduction, four animated statistics, and an activity photograph |
| Services | Four service cards from the home locale bundle, each linked to its `/services/:slug` detail route |
| Work | Horizontal carousel of four featured projects, with previous/next controls |
| Clients | Two `react-fast-marquee` rows of client wordmarks (JanSport, coway, LUMI, Serasa Bakehouse, tel-popek) |
| Why BMG | Five reason cards with Lucide icons from the local `iconMap` |
| Process | Six-step `ProcessStepper` (Discover, Strategize, Create, Produce, Execute, Amplify) |
| Field stories | Photo carousel with arrow controls |
| Event archive | Year-grouped timeline built from the shared event catalogue |
| CTA | Closing call to action linking to `/about-us` |

## Data and localization

Service titles from `src/data/services.js` are mapped back to their slugs with `serviceSlugByTitle`, so the localized cards on the home page still link to the correct detail pages. Event titles come from `src/data/events.js` via `localized(item.title, language)`. Page copy comes from `useStrings({ id, en, zh })` using `src/i18n/locale/{id,en,zh}/home.js`.

Photographs are Unsplash URLs held in a local `images` object. Statistics are rendered with `AnimatedCounter`.

## Event archive behaviour

`sortEventsByDateDesc()` orders events newest first, then groups them by year. An `IntersectionObserver` reveals each year group as it enters the viewport, and a scroll listener drives the vertical timeline progress line. Each year shows up to two events plus a "+N others" count.

## Interactions

The work and field carousels use `scrollBy` with smooth behaviour and `snap-x`. Client logos use two marquees: the top row moves left and the smaller bottom row moves right. See [Motion & animation](/en/features/motion).

## Related documentation

[Services](/en/pages/services) · [Event](/en/pages/event) · [About us](/en/pages/about-us)
