---
layout: home
pageClass: docs-home

hero:
  name: Project documentation
  text: BMG Docs
  tagline: The Berkah Media Gemilang website, explained without the guesswork.
  actions:
    - theme: brand
      text: Read the Docs
      link: /en/docs/quick-start
    - theme: alt
      text: For Everyone
      link: /en/for-everyone/

features:
  - title: For Everyone
    details: Company, services, how we work, legal notes, and contact. No code, no file names.
    link: /en/for-everyone/
    linkText: Start here
  - title: Docs
    details: Setup, architecture, configuration, styling, deployment, and troubleshooting for people working on the code.
    link: /en/docs/
    linkText: Start here
  - title: Pages
    details: One short note per website route, with copy, data, and SEO details for maintainers.
    link: /en/pages/
    linkText: Start here
---

# BMG documentation

Berkah Media Gemilang (BMG) is an event planner and creative partner based in Bandung, Indonesia. This site is its trilingual company profile, published at [berkahmediagemilang.github.io](https://berkahmediagemilang.github.io/).

Older documentation mixed public information and developer notes on the same pages. This version separates them: pick the section that matches why you are here.

## At a glance

| Section | For whom | What it gives you |
| --- | --- | --- |
| [For Everyone](/en/for-everyone/) | Clients, visitors, curious readers | Plain-language facts about BMG and how to get in touch |
| [Docs](/en/docs/) | Developers and maintainers | Setup, code structure, systems, and deployment |
| [Pages](/en/pages/) | Anyone changing a website page | One note per route, plus maintainer details |
| [Changelog](/en/changelog/) | Maintainers | Recent work, newest first |

## I want to…

| Goal | Go to |
| --- | --- |
| Know what BMG does | [About BMG](/en/for-everyone/about-bmg) |
| See the six services | [Services](/en/for-everyone/services) |
| Start a project with BMG | [Working with us](/en/for-everyone/working-with-us) |
| Run the app locally | [Quick start](/en/docs/quick-start) |
| Understand a specific screen | [Pages](/en/pages/) |
| See what changed recently | [Changelog](/en/changelog/) |

::: info
The documentation itself is built with [VitePress 1.6.4](https://vitepress.dev/) and written in two languages: Indonesian at `/` and English at `/en/`. It is not published to GitHub Pages; only the application build in `dist/` is deployed.
:::

## Choose your path {#bmg-index}

Four sections. One clear job each.

| # | Section | For whom | What it gives you |
| --- | --- | --- | --- |
| 01 | [For Everyone](/en/for-everyone/) | Clients, visitors, curious readers | Plain-language facts about BMG and how to get in touch |
| 02 | [Docs](/en/docs/) | Developers and maintainers | Setup, code structure, systems, and deployment |
| 03 | [Pages](/en/pages/) | Anyone changing a website page | One note per route, plus maintainer details |
| 04 | [Changelog](/en/changelog/) | Maintainers | Recent work, newest first |

## Under the hood {#bmg-specs}

The stack behind the site.

Facts verified from package.json, vite.config.js, `docs/.vitepress/config.js`, and the deploy workflow.

### Application

| Component | Detail |
| --- | --- |
| UI | [React 19 + React Router 7](https://react.dev/) |
| Build | [Vite 8 + Rolldown](https://vite.dev/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Locales | id / en / zh |

### Documentation

| Component | Detail |
| --- | --- |
| Tool | VitePress 1.6.4 |
| Locales | id + en |
| Diagrams | [Mermaid](https://mermaid.js.org/) |
| Output | `docs/.vitepress/dist/` |

[Review configuration](/en/docs/configuration)

## By the numbers {#bmg-highlights}

What BMG brings to an event.

Figures from the service and event catalogues in `src/data/`, shown in three languages on the site.

| Figure | Focus | Detail |
| --- | --- | --- |
| **[06](/en/pages/services)** | Services | From concept to promotion — used as one package or selected on their own. |
| **[15](/en/pages/event)** | Events | A dated archive with categories, locations, and related projects. |
| **[03](/en/docs/multilanguage)** | Languages | Indonesian, English, and Mandarin across every page. |
