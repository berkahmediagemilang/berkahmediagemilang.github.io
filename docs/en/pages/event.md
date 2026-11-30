# Event (`/event`)

The main event archive and the destination of the `/portfolio` redirect. It combines a filterable, paginated grid with a dark year-by-year timeline of past events.

## What you can find

| Section | Content |
| --- | --- |
| Hero | `PageHero` with a photo and Home → Event breadcrumb |
| Filters and grid | Six category buttons above six cards per page |
| Event archive | Timeline of the 15-event catalogue, grouped by year |
| CTA | Link to Contact |

The filters are All Events, Mice & Professional, Public & Community, Corporate, Gathering & Team Building, and Sport Events. Buttons expose `aria-pressed`, and changing a filter resets pagination to page 1.

## Where it links

- [Event detail](/en/pages/event-detail) from each card.
- [Contact](/en/pages/contact) from the closing CTA.
- [Compare](/en/pages/compare) — the classic archive maps its `portfolio` route here.

## Draft or limitation

The grid uses `AnimatePresence mode="wait"` keyed by filter and page. The archive shows the three most recent year groups and up to three events per year, with a "+N other events" count.

**For maintainers**

- **Route:** `/event` → `src/pages/Event.jsx`; `/portfolio` redirects here with `<Navigate to="/event" replace />`.
- **Copy:** `event` bundle via `useStrings({ id, en, zh })`.
- **Data:** `events`, `categoryLabels`, `formatEventDate()`, `sortEventsByDateDesc()` from `src/data/events.js`.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
