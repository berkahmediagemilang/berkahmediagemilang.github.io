# Common tasks

Short recipes for the edits that come up most often. Each row points at the file or system that owns the change.

## I want to…

| Goal | Go to | Note |
| --- | --- | --- |
| Run the app or docs | [Quick start](/en/docs/quick-start) | Two commands for each |
| Add a route | `src/app/router.jsx` | Lazy import + a note under [Pages](/en/pages/) |
| Add a service | `src/data/services.js` | Add `{ id, en, zh }` fields and a unique slug |
| Add an event | `src/data/events.js` | Add slug, date, categories, and localized fields |
| Edit page copy | `src/i18n/locale/{id,en,zh}/` | Keep all three bundles in step |
| Change a colour or font | `src/assets/css/tokens.css` | Values live in the `@theme` block |
| Change shared layout | `src/layouts/MainLayout.jsx` | Header, `Suspense` outlet, footer |
| Diagnose a bad build | [Troubleshooting](/en/docs/troubleshooting) | Base path and fallback are common causes |

## Edit a catalogue record

```js
{
  slug: 'event-planning',
  number: '01',
  category: { id, en, zh },
  title: { id, en, zh },
  text: { id, en, zh },
}
```

`localized(field, language)` picks the active language and falls back to Indonesian. Detail pages look up records by `slug`; an unknown slug renders the Not Found page. See [Multilanguage](/en/docs/multilanguage).

## Check before you finish

```bash
npm run lint
npm run build
npm run docs:build
```

:::tip
No test script is configured in `package.json`. The checks above are the local verification pipeline, followed by the Pages workflow on push to `main`.
:::

## Next steps

- [Architecture](/en/docs/architecture) — how routes, layout, and data connect.
- [Contributing](/en/docs/guide-contributing) — the handoff checklist.
