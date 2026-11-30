# Our team page (`/about-us/our-team`)

Source: `src/pages/OurTeam.jsx`. A child route of About us, with a breadcrumb of Home → About us → Our team.

## Layout

`PageHero` is followed by a section head and a responsive grid of team cards (two columns on small screens, three on large, four on extra-large). Each card shows a portrait or initials, name, role chip, short biography, and a "View detail" button.

There are 13 team entries. Portrait URLs come from a local `teamMeta` array; three entries use initials (GP, MA, SW) instead of a photo. Names, roles, biographies, and detail text come from the `our-team` locale bundles, merged with `teamMeta` by index.

## Detail dialog

Selecting a member opens a modal rendered with `createPortal` into `document.body`:

- `role="dialog"` with `aria-modal="true"` and a labelled title.
- The `Escape` key closes it.
- Body scrolling is locked while open and restored on close.
- Focus moves to the close button on open and returns to the triggering button on close.
- Clicking the backdrop closes the dialog; clicking inside stops propagation.

The dialog shows a larger portrait, role, longer description, a list of focus chips, and a button linking to `/contact`.

## Accessibility notes

Buttons declare `aria-haspopup="dialog"`. Portraits use an alt text combining name and role; initials placeholders are marked `aria-hidden="true"`.

## Related documentation

[About us](/en/pages/about-us) · [Contact](/en/pages/contact)
