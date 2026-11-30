# Compare page (`/bandingkan`)

Source: `src/pages/Compare.jsx`. Linked from the site footer. This page places the archived classic build next to the current site for visual review.

## Controls

Two control groups sit above the frames:

- **Page selector** — Home, About us, Services, Event, Contact. Buttons expose `aria-pressed`.
- **Device selector** — Desktop or Mobile. Mobile constrains each frame to a maximum width of 390px.

## Frame targets

Each selection drives two iframes:

| Selection | Classic (before) | Current (after) |
| --- | --- | --- |
| Home | `/classic/#/` | `/` |
| About us | `/classic/#/about-us` | `/about-us` |
| Services | `/classic/#/services` | `/services` |
| Event | `/classic/#/portfolio` | `/event` |
| Contact | `/classic/#/contact` | `/contact` |

The archived build keeps its original route names, so the current `/event` route maps to the classic `portfolio` page. Each caption also has an "Open full" link that opens the same target in a new tab with `rel="noreferrer"`.

## Availability

`classic/` is gitignored, so the classic frames only render when that archive is built and deployed alongside the site. The deployment workflow builds it automatically when the folder exists; otherwise those frames show the Pages 404 response. See [Deployment](/en/deployment).

## Localization

All headings, labels, and page names come from the `compare` locale bundles via `useStrings`. No catalogue data is used here.

## Related documentation

[Event](/en/pages/event) · [Project structure](/en/project-structure)
