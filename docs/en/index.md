---
pageType: home

hero:
  name: "BMG Docs"
  eyebrow: Project documentation
  text: "Four sections, each written for a different reader: the public, developers, page maintainers, and the people tracking changes."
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
  - title: Docs
    details: Setup, architecture, configuration, styling, deployment, and troubleshooting for people working on the code.
    link: /en/docs/
  - title: Pages
    details: One short note per website route, with copy, data, and SEO details for maintainers.
    link: /en/pages/
index:
  eyebrow: Choose your path
  title: Four sections. One clear job each.
specs:
  eyebrow: Under the hood
  title: The stack behind the site.
  note: Facts verified from package.json, vite.config.js, rspress.config.ts, and the deploy workflow.
  groups:
    - label: Application
      items:
        - term: UI
          value: React 19 + React Router 7
          url: https://react.dev/
        - term: Build
          value: Vite 8 + Rolldown
          url: https://vite.dev/
        - term: Styling
          value: Tailwind CSS 4
          url: https://tailwindcss.com/
        - term: Locales
          value: id / en / zh
    - label: Documentation
      items:
        - term: Tool
          value: Rspress 2.1.5
          url: https://rspress.dev/
        - term: Locales
          value: id + en
        - term: Diagrams
          value: Mermaid
          url: https://mermaid.js.org/
        - term: Output
          value: doc_build/
  action:
    text: Review configuration
    link: /en/docs/configuration
highlights:
  eyebrow: By the numbers
  title: What BMG brings to an event.
  note: Figures from the service and event catalogues in src/data/, shown in three languages on the site.
  items:
    - value: "06"
      label: Services
      detail: From concept to promotion — used as one package or selected on their own.
      link: /en/pages/services
    - value: "15"
      label: Events
      detail: A dated archive with categories, locations, and related projects.
      link: /en/pages/event
    - value: "03"
      label: Languages
      detail: Indonesian, English, and Mandarin across every page.
      link: /en/docs/multilanguage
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

:::info
The documentation itself is built with Rspress and written in two languages: Indonesian at `/` and English at `/en/`. It is not published to GitHub Pages; only the application build in `dist/` is deployed.
:::
