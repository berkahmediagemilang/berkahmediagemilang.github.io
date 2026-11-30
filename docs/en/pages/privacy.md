# Privacy policy page (`/privacy`)

Source: `src/pages/PrivacyPolicy.jsx`. Renders the privacy policy from structured locale data rather than hard-coded text.

## Structure

| Element | Description |
| --- | --- |
| Hero | `PageHero` with Home → Privacy breadcrumb and localized heading |
| Document meta | Effective date chip and a section count chip |
| Table of contents | A `.doc-toc` sidebar with numbered anchor links (`#privacy-1`, `#privacy-2`, ...) |
| Sections | `.doc-section` blocks with an icon, heading, paragraphs, and optional checklist |
| Footer actions | Links to `/contact`, `mailto:hello@bmg.co.id`, and a static HTML version |

## Data and icons

The nine policy sections live in the `privacy` locale bundles as objects with `id`, `title`, `paragraphs`, and optional `list`. A local `sectionIcons` map assigns a Lucide icon to each section id: ScrollText, Database, Users, Cookie, Share2, Lock, KeyRound, RefreshCw, and Mail. `shortTitle()` strips the leading number from a title for use in the table of contents.

The static version link points to `${import.meta.env.BASE_URL}privacy-policy.html`, so it resolves correctly on GitHub Pages.

## Styling

Document classes (`.doc-meta`, `.doc-layout`, `.doc-toc`, `.doc-section`, `.doc-list`) are defined in `src/assets/css/docs.css`.

## Related documentation

[Terms and conditions](/en/pages/terms) · [Help](/en/pages/help) · [Contact](/en/pages/contact)
