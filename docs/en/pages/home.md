# Home (`/`)

The landing page. It introduces BMG, shows the services and selected work, and ends with an event archive and a call to action. It is the only page without a shared `PageHero`; the hero belongs to the page itself.

## What you can find

| Section | Content |
| --- | --- |
| Hero | Headline, lead copy, event and contact buttons, three key figures |
| About | Introduction, four counting statistics, activity photo |
| Services | Six service cards linked to their detail pages |
| Work | Four featured projects in a horizontal scroller |
| Clients | Two marquee rows of client wordmarks |
| Why BMG | Five reason cards with Lucide icons |
| Process | Six-step stepper: Discover → Strategize → Create → Produce → Execute → Amplify |
| Field stories | Photo scroller |
| Event archive | Year-grouped timeline from the shared event catalogue |
| CTA | Link to the About us page |

## Where it links

- [Services](/en/pages/services) and [Service detail](/en/pages/service-detail) from the service cards.
- [Event](/en/pages/event) from the hero, archive, and field stories.
- [About us](/en/pages/about-us) from the closing CTA and [Contact](/en/pages/contact) from the hero.

## Draft or limitation

Client names, project photos, and Unsplash image URLs are content held in the page and locale files. The archive shows up to two events per year, with a count for the rest.

**For maintainers**

- **Route:** `/` → `src/pages/Home.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `home` bundle via `useStrings({ id, en, zh })` from `src/i18n/locale/`.
- **Data:** `src/data/services.js` for slugs, `src/data/events.js` via `sortEventsByDateDesc()`.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
