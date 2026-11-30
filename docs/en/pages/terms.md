# Terms & conditions (`/terms`)

The terms of use page, structured like the privacy page. It has five sections supplied by locale data and a table of contents.

## What you can find

| Element | Content |
| --- | --- |
| Hero | `PageHero` with Home → Terms breadcrumb |
| Document meta | Scope chip and section count chip |
| Table of contents | Numbered links `#terms-1` through `#terms-5` |
| Sections | Five blocks with an icon, heading, and body text |
| Footer actions | Buttons to Contact and Privacy policy |

The five topics are general terms, content use, third-party links, limitation of liability, and changes to the terms. The page states that site content belongs to BMG and may not be reused without written permission.

## Where it links

- [Privacy policy](/en/pages/privacy) from the footer actions.
- [Contact](/en/pages/contact) for questions about the terms.
- [Help](/en/pages/help) through the support group.

## Draft or limitation

Titles in the table of contents have their leading number removed by `shortTitle()`. The icons are positional, so the locale owns the wording only.

**For maintainers**

- **Route:** `/terms` → `src/pages/TermsCondition.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `terms` bundle; sections come from `t.sections`.
- **Data:** local positional `sectionIcons` array for indices 0–4.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
