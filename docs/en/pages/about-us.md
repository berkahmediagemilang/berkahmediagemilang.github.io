# About us (`/about-us`)

The company story page. It combines an introduction and figures with the vision, mission, values, and a route to the team. It opens with a `PageHero` that has a background photo and a Home → About us breadcrumb.

## What you can find

| Section | Content |
| --- | --- |
| Who we are | Two-column introduction and activity photo |
| Statistics | Four counting figures with positional Lucide icons |
| Team | Team photo, introduction, and a button to the team page |
| Vision & mission | Quoted vision followed by three mission cards |
| Values | Five value cards in a mixed two/three-column grid |
| CTA | Link to the Services page |

## Where it links

- [Our team](/en/pages/our-team) from the team section.
- [Services](/en/pages/services) from the closing CTA.
- [Home](/en/pages/home) through the breadcrumb.

## Draft or limitation

Statistics and wording are display copy; icon placement is fixed by index in the component, not by the locale data.

**For maintainers**

- **Route:** `/about-us` → `src/pages/AboutUs.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `about-us` bundle via `useStrings({ id, en, zh })`.
- **Data:** none from `src/data/`; `AnimatedCounter` renders the figures.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
