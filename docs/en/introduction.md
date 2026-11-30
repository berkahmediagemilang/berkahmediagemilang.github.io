# Introduction

## About the project

**Berkah Media Gemilang (BMG)** is an event planner and creative agency based in Bandung, Indonesia. This repository holds the company profile website: a React application that presents the company, its services, a catalogue of past events, and contact information.

The site is trilingual. Indonesian is the default language; English and Mandarin are available through the language switcher in the site header.

## What the site contains

| Route | Purpose |
| --- | --- |
| `/` | Home page with company overview, services, clients, process, and an Event archive |
| `/about-us` | Company story, statistics, vision, mission, and values |
| `/about-us/our-team` | Team grid with detail dialogs |
| `/services` | Catalogue of six services and the working approach |
| `/services/:slug` | Detail page for one service |
| `/event` | Filterable event grid and the Event archive timeline |
| `/event/:slug` | Detail page for one event |
| `/contact` | Contact form and company contact details |
| `/help`, `/faq` | Support and frequently asked questions |
| `/privacy`, `/terms` | Privacy policy and terms and conditions |
| `/bandingkan` | Compare view of the classic and current designs |

`/portfolio` redirects to `/event`, and any unmatched path renders the Not Found page. See [Architecture](/en/architecture) for the routing setup.

## Development stack

- **React 19** and **react-router-dom 7** for the interface and routing.
- **Vite 8** for the dev server and production build, using Rolldown code splitting.
- **Tailwind CSS 4** through `@tailwindcss/vite`, with design tokens in `@theme`.
- **motion** for transitions, **react-countup** for statistics, and **react-fast-marquee** for client logos.
- **Oxlint** for linting.
- **Rspress 2.1.5** for this documentation.

## About these docs

The documentation is split into three areas:

1. Guides — [Getting started](/en/getting-started), [Project structure](/en/project-structure), [Architecture](/en/architecture), [Configuration](/en/configuration), [Styling](/en/styling), and [Deployment](/en/deployment).
2. [Pages](/en/pages/home) — one page describing each real application route.
3. [Features](/en/features/multilanguage) — the cross-cutting systems for language and animation.

:::note
The documentation was migrated from an earlier VitePress setup to Rspress. The home page now uses `pageType: home` rather than the previous `layout: home` frontmatter.
:::
