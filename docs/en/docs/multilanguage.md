# Multilanguage

The application supports Indonesian (`id`), English (`en`), and Mandarin (`zh`), with Indonesian as the default. The documentation itself is written in two languages: Indonesian at `/` and English at `/en/`.

## At a glance

| File | Role |
| --- | --- |
| `src/i18n/language.js` | `LanguageContext` and `useLanguage()` |
| `src/i18n/LanguageProvider.jsx` | Persists the choice and sets the document language |
| `src/i18n/LanguageSwitcher.jsx` | Custom dropdown in the site header |
| `src/i18n/useStrings.js` | Selects strings from a page's locale bundle |
| `src/i18n/locale/{id,en,zh}/` | 15 bundles per language |
| `src/data/localized.js` | `localized(field, language)` for catalogue data |

## Language choice

`LanguageProvider` reads the localStorage key `bmg-language` on mount. Only `en` and `zh` are accepted from storage; anything else falls back to `id`. An effect writes the active code to `document.documentElement.lang` and saves it back to localStorage. `src/main.jsx` wraps the router in this provider.

## Page strings

Each page imports its own three bundles and calls:

```js
const t = useStrings({ id, en, zh })
```

`useStrings` returns `bundle[language] ?? bundle.id`. Because the imports live in the page module, translated copy lands in that page's lazy chunk instead of the entry bundle.

The 15 bundles are: about-us, common, compare, contact, event, event-detail, faq, help, home, not-found, our-team, privacy, service-detail, services, and terms. Header and footer copy comes from `common`.

## Catalogue data

Service and event fields are `{ id, en, zh }` objects resolved with `localized(field, language)`, which falls back to Indonesian. Event dates use `formatEventDate(date, language)`: a month-name form for Indonesian and English, and a year/month/day form for Mandarin.

## Switcher and docs locales

`LanguageSwitcher.jsx` is a custom dropdown using `AnimatePresence` and `motion.div`, not a native select. Options are Bahasa Indonesia / ID, English / EN, and 中文 / ZH; a document-level listener closes the menu on outside clicks.

For the docs, VitePress serves Indonesian at `/` from the `docs/` root and `docs/en/` under `/en/`. See [Configuration](/en/docs/configuration) and [Motion](/en/docs/motion).
