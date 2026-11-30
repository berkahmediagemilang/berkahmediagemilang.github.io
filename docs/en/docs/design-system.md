# Design system

Styling is Tailwind CSS 4 through the `@tailwindcss/vite` plugin, plus a hand-written stylesheet layer under `src/assets/css/`. There is no PostCSS configuration. See [Configuration](/en/docs/configuration) for how the plugin is registered.

## At a glance

| Concern | Home |
| --- | --- |
| Tokens | `src/assets/css/tokens.css` (`@theme`) |
| Entry point | `src/index.css` |
| Shared components | `src/components/ui.jsx` |
| Fonts | Google Fonts in `index.html` |
| Motion styles | `src/assets/css/animations.css` |

## Import order

```css
@import "tailwindcss";
```

`src/index.css` then imports stylesheets in a fixed order so tokens and base rules exist before components use them:

```text
tokens → base → layout → typography → controls → surfaces
       → fallback → process → motion → docs → help → faq → chrome → animations
```

Component files use `@layer components`; `chrome.css` and `animations.css` stay unlayered so they win over component styles.

## Tokens

| Group | Values |
| --- | --- |
| Ink | `--color-ink-950` `#060b17` to `--color-ink-600` `#1f2f52` |
| Neutrals | `--color-paper` `#f7f8fa`, `--color-line` `#e4e8f0`, `--color-muted` `#4a5568` |
| Brand | `--color-brand-500` `#2e6bec`, with 50–900 shades |
| Accent | `--color-accent-500` `#3b82f6`, `--color-accent-600` `#1f5fe0` |
| Type | `--font-sans` (Inter), `--font-display` (Sora), fluid display/h1/h2/h3/lead sizes |
| Shape & layout | `--radius-xs` 6px to `--radius-pill` 999px; `--gutter`, `--section-y`, `--header-h` 72px |

Accent blue is the main interactive colour; brand blue is used for links and actions on light surfaces.

## Shared pieces

`src/components/ui.jsx` provides `Wrap`, `Eyebrow`, `ButtonLink`, `SectionHead`, `PageHero`, and `Logo`. Repeated classes include `.wrap`, `.page-hero`, `.breadcrumb`, `.card`, `.chip`, `.icon-badge`, `.stat__value`, `.timeline`, `.help-tile`, `.faq-item`, and `.doc-layout`.

`animations.css` defines `rise`, `page-enter`, `menu-in`, and `loader-spin`, plus a `prefers-reduced-motion` block that shortens durations. JavaScript-driven effects are documented in [Motion](/en/docs/motion).
