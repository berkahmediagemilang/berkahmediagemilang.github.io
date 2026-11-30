# Terms and conditions page (`/terms`)

Source: `src/pages/TermsCondition.jsx`. Structured like the privacy page, with content supplied by locale bundles.

## Structure

| Element | Description |
| --- | --- |
| Hero | `PageHero` with Home → Terms breadcrumb and localized heading |
| Document meta | Scope chip and a section count chip |
| Table of contents | `.doc-toc` sidebar with numbered links (`#terms-1` through `#terms-5`) |
| Sections | Five `.doc-section` blocks, each with an icon, heading, and body text |
| Footer actions | Buttons to `/contact` and `/privacy` |

## Data and icons

Section content comes from `t.sections` in the `terms` locale bundles. A positional `sectionIcons` array maps index 0–4 to ScrollText, FileText, Link2, ShieldAlert, and RefreshCw. Titles in the table of contents have their leading number removed by `shortTitle()`.

## Styling

The page reuses the document layout classes from `src/assets/css/docs.css`: `.doc-meta`, `.doc-layout`, `.doc-toc`, and `.doc-section`.

## Related documentation

[Privacy policy](/en/pages/privacy) · [Help](/en/pages/help) · [Contact](/en/pages/contact)
