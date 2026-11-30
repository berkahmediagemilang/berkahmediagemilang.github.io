# About us page (`/about-us`)

Source: `src/pages/AboutUs.jsx`. Uses `PageHero` with an activity photograph and a breadcrumb of Home → About us.

## Sections

| Section | Content |
| --- | --- |
| Who we are | Introduction copy and an activity photo in a two-column grid |
| Statistics | Four figures in a bordered strip, rendered with `AnimatedCounter` and positional Lucide icons |
| Team | Photo, introduction, and a button linking to `/about-us/our-team` |
| Vision & mission | A quoted vision block followed by three mission cards |
| Values | Five value cards in a six-column grid (three at two columns, two at three columns) |
| CTA | Closing call to action linking to `/services` |

## Copy and icons

All text comes from `useStrings({ id, en, zh })` with the `about-us` locale bundles. Icon arrays (`statIcons`, `missionIcons`, `valueIcons`) are positional: the locale owns the wording, while the component owns which Lucide icon appears at each index.

The statistics reuse the same `AnimatedCounter` component as the [Home page](/en/pages/home), so the numbers count up when their section is reached.

## Navigation

The team button is the only route out of this page and points to [Our team](/en/pages/our-team). The closing CTA leads to [Services](/en/pages/services).
