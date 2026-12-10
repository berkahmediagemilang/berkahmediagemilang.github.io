# FAQ (`/faq`)

A searchable list of four questions presented as native accordions. The page is part of the support group reached from the Help centre and the footer.

## What you can find

- A `PageHero` without a background image, followed by a tools row.
- A search input with a live count such as "Showing {shown} of {total}".
- Questions numbered with a two-digit prefix, each in a native ``<details>`` element.
- An empty state with a contact button when no keyword matches.

The four questions cover how to contact BMG, events outside Bandung, planning time (typically 2 to 8 weeks), and vendor coordination.

## Where it links

- [Help](/en/pages/help) through the support group.
- [Contact](/en/pages/contact) from the empty state and the persistent "Still have questions?" button.

## Draft or limitation

Search trims and lowercases the term before matching question and answer text. The first item is open by default only when the search field is empty.

**For maintainers**

- **Route:** `/faq` → `src/pages/FAQ.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `faq` bundle; questions and answers come from `t.items`.
- **Data:** none; results are filtered client-side from locale text.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
