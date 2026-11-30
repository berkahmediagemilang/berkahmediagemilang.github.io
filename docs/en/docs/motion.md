# Motion

Animation is split between the `motion` library, CSS keyframes, and `IntersectionObserver` timelines. There is no shared reveal hook in the committed source; the old hook exists only in the gitignored `classic/` archive.

## At a glance

| Package | Use |
| --- | --- |
| `motion` (`motion/react`) | `motion`, `AnimatePresence`, `useInView`, `useReducedMotion` |
| `react-countup` | Statistics through `AnimatedCounter.jsx` |
| `react-fast-marquee` | Two client-logo rows on the Home page |

## Entrance and transitions

`MainLayout` applies the `.page-enter` class to `<main>`, keyed on `location.pathname`, so each navigation fades in and lifts content by 8px. The `rise` keyframe uses a larger 16px lift for other entrance elements.

The [Event page](/en/pages/event) wraps its grid in `AnimatePresence mode="wait"`, keyed by filter and page, and staggers card entrances. The [language switcher](/en/docs/multilanguage) animates its dropdown with `AnimatePresence` and `motion.div`.

## View-driven effects

- [Services](/en/pages/services) uses `useInView(ref, { once: true, amount: 0.2 })` to reveal the approach timeline, with `useReducedMotion()` as a shortcut.
- [Home](/en/pages/home) and [Event](/en/pages/event) observe `[data-timeline-group]` elements to reveal year groups, and use a scroll listener for the timeline progress line.
- Statistics on Home and [About us](/en/pages/about-us) count up with `AnimatedCounter`.

## Marquees and carousels

Home renders two `Marquee` rows: the top row moves left at speed 42, the smaller bottom row moves right at speed 36, and both pause on hover. The work and field sections use native horizontal scrolling with `scrollBy({ behavior: 'smooth' })` and CSS scroll snapping rather than a carousel library.

## Reduced motion

`src/assets/css/animations.css` contains a `prefers-reduced-motion: reduce` block: `scroll-behavior` becomes `auto` and animation and transition durations drop to `0.01ms`. Components using `useReducedMotion()` also skip their view-triggered reveals. Token values and keyframes are described in [Design system](/en/docs/design-system).
