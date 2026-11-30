# Motion & animation

Motion is spread across a JavaScript library and CSS keyframes. There is no shared reveal hook in the current source; the old hook lives only in the gitignored `classic/` archive.

## Libraries

| Package | Use |
| --- | --- |
| `motion` (`motion/react`) | `motion`, `AnimatePresence`, `useInView`, `useReducedMotion` |
| `react-countup` | Counting statistics through `AnimatedCounter.jsx` |
| `react-fast-marquee` | Two client-logo rows on the Home page |

## Entrance and transition effects

`MainLayout` gives `<main>` the `.page-hero`-adjacent `page-enter` animation by applying the `.page-enter` class, keyed on `location.pathname`. The `page-enter` keyframe fades in and lifts content by 8px. The `rise` keyframe is a larger 16px lift used by other entrance elements.

The [Event page](/en/pages/event) wraps its card grid in `AnimatePresence mode="wait"` keyed by filter and page number, then staggers card entrances by index. The [language switcher](/en/features/multilanguage) animates its dropdown with `AnimatePresence` and `motion.div`.

## View-driven effects

- **Services** uses `useInView(ref, { once: true, amount: 0.2 })` to reveal the approach timeline; `useReducedMotion()` short-circuits the reveal.
- **Home** and **Event** use `IntersectionObserver` on `[data-timeline-group]` elements to reveal year groups, plus a scroll listener that drives the vertical timeline progress line.
- **Home** statistics and the figure strips on [About us](/en/pages/about-us) count up with `AnimatedCounter`.

## Marquees and carousels

The Home clients section renders two `Marquee` rows: the top row at speed 42 moving left, and a smaller bottom row at speed 36 moving right. Both pause on hover. The work and field sections use native horizontal scrolling with `scrollBy({ behavior: 'smooth' })` and CSS scroll snapping rather than a JavaScript carousel library.

## Reduced motion

`src/assets/css/animations.css` contains a `prefers-reduced-motion: reduce` block that sets `scroll-behavior: auto` and reduces animation and transition durations to `0.01ms`. Components that use `useReducedMotion()` also bypass their view-triggered reveals in this mode.

## Related documentation

[Event](/en/pages/event) · [Services](/en/pages/services) · [Styling](/en/styling)
