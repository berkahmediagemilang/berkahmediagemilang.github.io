# FAQ page (`/faq`)

Source: `src/pages/FAQ.jsx`. Presents a searchable list of questions as native accordions.

## Structure

A `PageHero` (no background image) is followed by a tools row and the question list. The tools row contains a search input with a `Search` icon and a live count such as "Showing {shown} of {total}".

## Behaviour

- Questions come from `t.items` in the `faq` locale bundles.
- The search term is trimmed and lowercased, then matched against each question and answer.
- Results are numbered with a two-digit prefix (`01`, `02`, ...).
- Each item is a native `<details>` element. The first item is open by default only when the search field is empty.
- A `Plus` icon rotates through CSS as the accordion opens.
- When nothing matches, an empty state appears with a button to `/contact`.

A persistent "Still have questions?" button below the list also leads to `/contact`.

## Styling

Search, count, list, item, summary, answer, and empty-state classes (`.faq-tools`, `.faq-item`, `.faq-summary`, `.faq-answer`, `.faq-empty`) come from `src/assets/css/faq.css`.

## Related documentation

[Help](/en/pages/help) · [Contact](/en/pages/contact)
