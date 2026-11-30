# Privacy policy (`/privacy`)

The full privacy policy, rendered from structured locale data. It has nine numbered sections, a table of contents, and links to contact and a script-free version.

## What you can find

| Element | Content |
| --- | --- |
| Hero | `PageHero` with Home → Privacy breadcrumb |
| Document meta | Effective-date chip and section count chip |
| Table of contents | Numbered anchor links (`#privacy-1` … `#privacy-9`) |
| Sections | Icon, heading, paragraphs, optional checklist |
| Footer actions | Contact, email, and a static HTML version |

Topics include data collection, use of data, browser storage, third-party services, retention, rights under the Indonesian Personal Data Protection Law, changes, and contact. The policy shows an effective date of 12 November 2026.

## Where it links

- [Terms & conditions](/en/pages/terms) as the companion legal page.
- [Contact](/en/pages/contact) and `mailto:hello@bmg.co.id` from the footer.
- `privacy-policy.html` for the static, script-free version.

## Draft or limitation

Text and effective date are content, not code. The static version path is built from `import.meta.env.BASE_URL` so it resolves on GitHub Pages.

**For maintainers**

- **Route:** `/privacy` → `src/pages/PrivacyPolicy.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `privacy` bundle; nine objects with `id`, `title`, `paragraphs`, optional `list`.
- **Data:** local `sectionIcons` map; `shortTitle()` strips the number for the TOC.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
