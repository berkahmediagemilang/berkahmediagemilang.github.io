# Event page (`/event`)

Source: `src/pages/Event.jsx`. This is the destination of the `/portfolio` redirect and the main Event archive view.

## Page structure

1. **Hero** — `PageHero` with a photograph and Home → Event breadcrumb.
2. **Filters and grid** — category buttons above a paginated card grid.
3. **Event archive** — a dark timeline of past events grouped by year.
4. **CTA** — closing call to action linking to `/contact`.

## Filters

The filter list is defined in the component:

| Filter | Matching rule |
| --- | --- |
| All Events | Every entry |
| Mice & Professional | Category `mice` or `hybrid` |
| Public & Community | Category `public` or `tenant` |
| Corporate | Category `corporate` |
| Gathering & Team Building | Entries with `gathering: true` |
| Sport Events | Category `sport` |

Buttons expose `aria-pressed`. Changing the filter resets pagination to page 1.

## Grid and pagination

Results are shown six per page. The grid is wrapped in `AnimatePresence mode="wait"` keyed by filter and page, so the previous set fades out before the next set fades in; cards use staggered entrance delays. Each card links to `/event/${slug}`, shows a localized category chip, place, and a date formatted by `formatEventDate(date, language)`.

## Event archive

`sortEventsByDateDesc()` orders the 15 entries newest first. They are grouped by year and rendered on a vertical timeline with an `IntersectionObserver` for reveal and a scroll listener for the progress line. The section shows the three most recent year groups and up to three events per year, with a "+N other events" count where more exist.

## Related documentation

[Event detail](/en/pages/event-detail) · [Compare](/en/pages/compare) · [Motion & animation](/en/features/motion)
