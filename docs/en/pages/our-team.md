# Our team (`/about-us/our-team`)

A child page of About us. It shows the team as a responsive card grid and opens a detail dialog for each person. The breadcrumb is Home → About us → Our team.

## What you can find

- A `PageHero` and section head, followed by a grid of 13 team cards.
- Each card shows a portrait or initials, name, role chip, short biography, and a detail button.
- The detail dialog has a larger portrait, role, longer description, focus chips, and a contact link.
- The dialog uses a portal, `role="dialog"`, Escape to close, backdrop close, scroll lock, and focus return.

## Where it links

- [About us](/en/pages/about-us) through the breadcrumb.
- [Contact](/en/pages/contact) from the dialog's call to action.
- [Home](/en/pages/home) through the breadcrumb's first step.

## Draft or limitation

Portrait URLs and three initials placeholders are held locally in the component. Names, roles, and biographies come from the locale bundles and are merged by index, so adding a person requires updating both sides.

**For maintainers**

- **Route:** `/about-us/our-team` → `src/pages/OurTeam.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `our-team` bundle via `useStrings({ id, en, zh })`.
- **Data:** local `teamMeta` array in `OurTeam.jsx`, merged with `t.team` by index.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
