# Styling

## Tailwind CSS 4

Styling uses Tailwind CSS 4 through the `@tailwindcss/vite` plugin declared in `vite.config.js`. There is no PostCSS configuration. `src/index.css` begins with:

```css
@import "tailwindcss";
```

It then imports the component stylesheets in a fixed order. Tokens and base rules come first so later files can use the custom properties from `tokens.css`.

```text
tokens.css → base.css → layout.css → typography.css → controls.css
           → surfaces.css → fallback.css → process.css → motion.css
           → docs.css → help.css → faq.css → chrome.css → animations.css
```

Component files open their own `@layer components` block so Tailwind utilities continue to win over them. `chrome.css` and `animations.css` are deliberately unlayered, keeping them above the components layer.

## Design tokens

`src/assets/css/tokens.css` declares an `@theme` block. The main values are:

| Group | Tokens |
| --- | --- |
| Ink | `--color-ink-950` `#060b17` through `--color-ink-600` `#1f2f52` |
| Neutrals | `--color-paper` `#f7f8fa`, `--color-line` `#e4e8f0`, `--color-muted` `#4a5568` |
| Brand blue | `--color-brand-500` `#2e6bec`, with 50–900 shades |
| Accent blue | `--color-accent-500` `#3b82f6`, `--color-accent-600` `#1f5fe0` |
| Type | `--font-sans` (Inter), `--font-display` (Sora), fluid display/h1/h2/h3/lead sizes |
| Radius | `--radius-xs` 6px through `--radius-pill` 999px |
| Layout | `--gutter`, `--section-y`, `--header-h` (72px) |

Accent blue is the dominant interactive colour; brand blue is used for links and actions on light surfaces.

## Shared UI classes

`src/components/ui.jsx` supplies the building blocks used across pages:

- `Wrap` — centred content column (`.wrap`).
- `Eyebrow` — small uppercase label with modifiers such as `eyebrow--onDark`.
- `ButtonLink` — renders a router `Link` when given `to`, otherwise an anchor with `href`.
- `SectionHead` — eyebrow, `.h2` title, optional `.lead`.
- `PageHero` — inner-page hero with optional image, scrim, breadcrumb, and `.display-2` title.
- `Logo` — brand mark using `/bmg-logo.jpg` and a "BMG" wordmark.

Repeated classes include `.page-hero`, `.breadcrumb`, `.card`, `.chip`, `.icon-badge`, `.stat__value`, `.timeline`, `.help-tile`, `.faq-item`, and `.doc-layout`.

## Fonts and motion styles

Inter (400/500/600/700) and Sora (600/700/800) are loaded from Google Fonts in `index.html`. `animations.css` defines the `rise`, `page-enter`, `menu-in`, and `loader-spin` keyframes and a `prefers-reduced-motion` block that shortens animations and transitions. For the JavaScript-driven effects, see [Motion & animation](/en/features/motion).
