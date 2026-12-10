# Pages

One short note per screen of the BMG website. Each note describes what a visitor sees, where the page leads, and the exact copy, data, and SEO sources a maintainer needs.

Use [Architecture](/en/docs/architecture) for the route table and [For Everyone](/en/for-everyone/) for plain-language company information.

## What you can find

| Group | Pages |
| --- | --- |
| Company | [Home](/en/pages/home) · [About us](/en/pages/about-us) · [Our team](/en/pages/our-team) |
| Services & events | [Services](/en/pages/services) · [Service detail](/en/pages/service-detail) · [Event](/en/pages/event) · [Event detail](/en/pages/event-detail) · [Compare](/en/pages/compare) |
| Contact & support | [Contact](/en/pages/contact) · [Help](/en/pages/help) · [FAQ](/en/pages/faq) · [Privacy](/en/pages/privacy) · [Terms](/en/pages/terms) |

## Where it links

- [Documentation](/en/docs/) — how the site is built and deployed.
- [Changelog](/en/changelog/) — recent changes that may affect a page.
- [For Everyone](/en/for-everyone/) — the same topics without code.

## I want to…

| Goal | Go to |
| --- | --- |
| Find the component for a URL | [Architecture](/en/docs/architecture) |
| Find the copy for a URL | The matching page note's **Copy** field |
| Find the catalogue behind a page | The matching page note's **Data** field |
| Check SEO metadata | The matching page note's **SEO** field |

**For maintainers**

- **Route:** none — this is the index of the Pages section, not an application screen.
- **Copy:** this file only; it has no locale bundle.
- **Data:** none; the tables above are static.
- **SEO:** docs metadata comes from `docs/.vitepress/config.js`; the app's global tags live in `index.html`.
