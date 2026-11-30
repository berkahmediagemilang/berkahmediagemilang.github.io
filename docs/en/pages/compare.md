# Compare (`/bandingkan`)

A review page linked from the site footer. It places the archived classic build beside the current site in two iframes, with selectors for page and device.

## What you can find

| Control | Options |
| --- | --- |
| Page | Home, About us, Services, Event, Contact — exposed with `aria-pressed` |
| Device | Desktop or Mobile; mobile constrains frames to 390px |

| Selection | Classic frame | Current frame |
| --- | --- | --- |
| Home | `/classic/#/` | `/` |
| About us | `/classic/#/about-us` | `/about-us` |
| Services | `/classic/#/services` | `/services` |
| Event | `/classic/#/portfolio` | `/event` |
| Contact | `/classic/#/contact` | `/contact` |

Each caption has an "Open full" link that opens the same target in a new tab with `rel="noreferrer"`.

## Where it links

- [Event](/en/pages/event) — the current route that replaces the classic `portfolio` page.
- [Deployment](/en/docs/deployment) — why the classic build may be absent.
- [Project structure](/en/docs/project-structure) — where the archive lives locally.

## Draft or limitation

`classic/` is gitignored and normally absent from CI, so the classic frames show the Pages 404 response in production. The archived build keeps its original route names.

**For maintainers**

- **Route:** `/bandingkan` → `src/pages/Compare.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `compare` bundle via `useStrings({ id, en, zh })`; no catalogue data.
- **Data:** none; frame targets are local constants in the component.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
