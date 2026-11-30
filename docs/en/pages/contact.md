# Contact page (`/contact`)

Source: `src/pages/Contact.jsx`. Combines a contact form with company details and a map link.

## Form fields

| Field | Control | Notes |
| --- | --- | --- |
| Name | Text input | Required, `autocomplete="name"` |
| Email | Email input | Required, `autocomplete="email"` |
| Phone | `react-phone-number-input` | `defaultCountry="ID"`, `international`, flags from `react-phone-number-input/flags`, calling code not editable |
| Inquiry | Select | Event Planning (default), Event Production, Brand Activation, Media & Digital, plus a localized "Other" option |
| Message | Textarea | Required |

Labels, placeholders, and helper text come from the `contact` locale bundles. The privacy note under the fields is replaced by a localized "sent" message after submission.

## Submission behaviour

```js
window.location.href = `mailto:hello@bmg.co.id?subject=${subject}&body=${body}`
setSent(true)
```

`handleSubmit` prevents the default action, reads values with `FormData`, URL-encodes a subject and body, opens the visitor's mail client, and marks the form as sent.

:::warning
There is no backend and no API endpoint. The form relies entirely on the visitor's mail application; a successful `mailto:` launch does not confirm that a message was delivered.
:::

## Contact details

The sidebar lists address, `hello@bmg.co.id`, `+62 812-3456-7890`, and opening hours. Email and phone are real links (`mailto:` and `tel:`). A stylised map tile links to Google Maps for Jl. Tamblong No. 46, Bandung.

## Related documentation

[Help](/en/pages/help) · [FAQ](/en/pages/faq) · [Privacy policy](/en/pages/privacy)
