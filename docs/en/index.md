---
pageType: home

hero:
  name: "BMG Docs"
  text: "Documentation for the Berkah Media Gemilang project"
  tagline: A trilingual company profile built with React 19, Vite 8, and Tailwind CSS 4
  actions:
    - theme: brand
      text: Get Started
      link: /en/introduction
    - theme: alt
      text: Project Structure
      link: /en/project-structure

features:
  - title: Three languages
    details: Indonesian, English, and Mandarin copy ship with each page; the chosen language is kept in localStorage.
  - title: Lazy routes and an Event archive
    details: Every route loads as its own chunk, and the Event archive is grouped into a year-by-year timeline.
  - title: Modern frontend stack
    details: React 19, React Router 7, Vite 8 with Rolldown code splitting, and Tailwind CSS 4 with design tokens.
---

# Welcome

This documentation covers the **Berkah Media Gemilang (BMG)** website end to end: how to run it, how the source is organised, how pages and shared systems work, and how the site is deployed.

BMG is an event planner and creative partner based in Bandung, Indonesia. The site is a company profile available in Indonesian, English, and Mandarin. It is published at [berkahmediagemilang.github.io](https://berkahmediagemilang.github.io/) from the `berkahmediagemilang/berkahmediagemilang.github.io` repository.

## Where to start

| Topic | Page |
| --- | --- |
| What the project is and what these docs cover | [Introduction](/en/introduction) |
| Install dependencies and run the site locally | [Getting started](/en/getting-started) |
| Explore the folders | [Project structure](/en/project-structure) |
| Understand routing, layout, and data flow | [Architecture](/en/architecture) |
| Review build settings and dependencies | [Configuration](/en/configuration) |
| Learn how styling is organised | [Styling](/en/styling) |
| Publish the site with GitHub Pages | [Deployment](/en/deployment) |

## Reference

- [Pages](/en/pages/home) — one page per application route.
- [Multilanguage](/en/features/multilanguage) — locale bundles and the language switcher.
- [Motion & animation](/en/features/motion) — entrance effects, counters, marquees, and reduced-motion handling.

:::info
The documentation itself is built with Rspress. Its command reference lives in [Getting started](/en/getting-started) and [Deployment](/en/deployment).
:::
