# Contact (`/contact`)

The contact page combines a form with office details and a map link. It is the main conversion point for the site and the destination of several calls to action.

## What you can find

| Field | Control |
| --- | --- |
| Name | Text input, required |
| Email | Email input, required |
| Phone | `react-phone-number-input`, default country ID, international format |
| Inquiry | Select with four preset types plus a localized "Other" |
| Message | Textarea, required |

The sidebar lists the Bandung office address, `hello@bmg.co.id`, `+62 812-3456-7890`, and business hours (Monday–Friday, 09.00–18.00 WIB). The map tile links to Google Maps.

## Where it links

- [Help](/en/pages/help) and [FAQ](/en/pages/faq) for support before writing.
- [Privacy policy](/en/pages/privacy) for how submitted details are handled.
- The Google Maps link for the office address.

## Draft or limitation

There is no backend or API endpoint. Submitting opens the visitor's mail client with a URL-encoded subject and body, and the page then shows a "sent" message. Opening the mail app does not confirm delivery.

**For maintainers**

- **Route:** `/contact` → `src/pages/Contact.jsx`, lazy-loaded via `src/app/router.jsx`.
- **Copy:** `contact` bundle via `useStrings({ id, en, zh })`.
- **Data:** none; `handleSubmit` uses `FormData` and `window.location.href = mailto:...`.
- **SEO:** global title and OG tags in `index.html`; no per-route metadata is injected.
