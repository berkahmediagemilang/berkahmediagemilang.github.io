# Help page (`/help`)

Source: `src/pages/Help.jsx`. A small hub that points visitors to the most useful support pages.

## Structure

The page opens with a `PageHero` that has no background image, then a hint line with a `LifeBuoy` icon and three tiles:

| Tile | Destination | Icon |
| --- | --- | --- |
| Contact | `/contact` | `Headset` |
| Privacy | `/privacy` | `ShieldCheck` |
| FAQ | `/faq` | `MessageCircleQuestion` |

Each tile shows a title, short description, and call-to-action cue. Everything except the icons is read from the `help` locale bundles with `useStrings`; the icon map is keyed by tile name so labels never depend on hard-coded language checks.

## Styling

Tiles use the `.help-tile`, `.help-tile__icon`, `.help-tile__title`, `.help-tile__desc`, and `.help-tile__cta` classes from `src/assets/css/help.css`, loaded through `docs.css` and `help.css` in `src/index.css`.

## Behaviour

The page is a static hub: there are no forms, filters, or network requests. All three tiles are router links, so navigation stays within the single-page application. `PageHero` is used without an `image` prop, which renders the text-only variant with the shared scrim.

## Related documentation

[FAQ](/en/pages/faq) · [Contact](/en/pages/contact) · [Privacy policy](/en/pages/privacy)
