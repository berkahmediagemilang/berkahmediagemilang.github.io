# Multilanguage

The site supports Indonesian (`id`), English (`en`), and Mandarin (`zh`). Indonesian is the default.

## Core files

| File | Role |
| --- | --- |
| `src/i18n/language.js` | `LanguageContext` and `useLanguage()` |
| `src/i18n/LanguageProvider.jsx` | Persists the choice and sets the document language |
| `src/i18n/LanguageSwitcher.jsx` | Animated dropdown in the site header |
| `src/i18n/useStrings.js` | Selects strings from a page's locale bundle |
| `src/i18n/locale/{id,en,zh}/` | 15 bundles per language |
| `src/data/localized.js` | `localized(field, language)` for catalogue data |

## Provider

On mount, `LanguageProvider` reads localStorage key `bmg-language`. Only `en` and `zh` are accepted from storage; any other value falls back to `id`. An effect writes the active code to `document.documentElement.lang` and saves it back to localStorage. `src/main.jsx` wraps the router in this provider.

## Page strings

Each page imports its own three bundles and calls:

```js
const t = useStrings({ id, en, zh })
```

`useStrings` returns `bundle[language] ?? bundle.id`. Because the imports sit in the page module, translated copy is bundled with that page's lazy chunk instead of the application entry.

The 15 bundles are: about-us, common, compare, contact, event, event-detail, faq, help, home, not-found, our-team, privacy, service-detail, services, and terms. Shared header and footer copy lives in `common`.

## Catalogue data

Service and event records store translatable fields as `{ id, en, zh }` objects. `localized(field, language)` picks `field[language]` and falls back to `field.id`. Event dates use `formatEventDate(date, language)`, which has separate Indonesian, English, and Chinese output forms.

## Language switcher

`LanguageSwitcher.jsx` is a custom dropdown, not a native `<select>`. It uses `AnimatePresence` and `motion.div` for the open/close transition, `Globe` and `ChevronDown` icons on the trigger, and `Check` beside the active option. Options are Bahasa Indonesia / ID, English / EN, and 中文 / ZH. A document-level `mousedown` listener closes the menu on outside clicks.

## Documentation locales

This documentation follows the same three-language layout. Indonesian files in `docs/id/` are served without a prefix and English files in `docs/en/` under `/en/`. See [Configuration](/en/configuration) and [Motion & animation](/en/features/motion).
