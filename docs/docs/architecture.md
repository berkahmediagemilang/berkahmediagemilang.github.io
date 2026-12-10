# Arsitektur

Aplikasi ini adalah situs React yang dirender di klien, dengan rute lazy, layout bersama, bundle bahasa, dan dua file katalog. Halaman ini adalah peta yang dibutuhkan pengembang sebelum mengubah routing atau perilaku bersama.

## Sekilas

| Lapisan | Lokasi | Peran |
| --- | --- | --- |
| Entry | `src/main.jsx` | StrictMode, language provider, router |
| Rute | `src/app/router.jsx` | `createBrowserRouter`, halaman lazy, redirect |
| Layout | `src/layouts/MainLayout.jsx` | Header, outlet `Suspense`, footer, pengaturan scroll |
| Naskah | `src/i18n/locale/{id,en,zh}/` | 15 bundle per bahasa |
| Data | `src/data/` | Katalog layanan dan acara |

```mermaid
flowchart TD
  A["src/main.jsx<br/>StrictMode"] --> B["LanguageProvider<br/>bmg-language"]
  B --> C["RouterProvider<br/>basename dari BASE_URL"]
  C --> D["MainLayout<br/>header · Suspense · footer"]
  D --> E["chunk halaman lazy"]
  E --> F["useStrings(bundle locale)"]
  E --> G["localized(field, language)"]
  G --> H["services.js / events.js"]
```

## Titik masuk

`src/main.jsx` memasang aplikasi di dalam `StrictMode`, membungkus `RouterProvider` dengan `LanguageProvider`, dan mengimpor `src/index.css`.

```jsx
<StrictMode>
  <LanguageProvider>
    <RouterProvider router={router} />
  </LanguageProvider>
</StrictMode>
```

## Rute

`createBrowserRouter` memakai `basename` dari `import.meta.env.BASE_URL` dengan garis miring di akhir dibuang: `/` secara lokal, `/<repo>/` untuk build project-site.

| Jalur | Komponen |
| --- | --- |
| `/` | `Home` |
| `/about-us` | `AboutUs` |
| `/about-us/our-team` | `OurTeam` |
| `/services` | `Services` |
| `/services/:slug` | `ServiceDetail` |
| `/event` | `Event` |
| `/event/:slug` | `EventDetail` |
| `/portfolio` | `<Navigate to="/event" replace />` |
| `/contact` | `Contact` |
| `/privacy` | `PrivacyPolicy` |
| `/terms` | `TermsCondition` |
| `/help` | `Help` |
| `/faq` | `FAQ` |
| `/bandingkan` | `Compare` |
| `*` | `NotFound` |

Setiap rute berbasis komponen memakai `lazy(() => import('@/pages/...'))`, sehingga tiap halaman menjadi chunk tersendiri. Redirect adalah satu-satunya rute tanpa komponen lazy. Lihat [Referensi halaman](/pages/) untuk isi tiap layar.

## Layout dan data

`MainLayout` merender tautan skip, header situs, `<main>` dengan `Suspense` di sekitar `Outlet`, dan footer. Naskah header dan footer berasal dari bundle `common` bersama, bukan dari halaman masing-masing. Efek lokasi menggulir ke target hash atau kembali ke atas.

- `src/data/services.js` — enam layanan plus `getServiceBySlug()`.
- `src/data/events.js` — lima belas acara, `categoryLabels`, `formatEventDate()`, `sortEventsByDateDesc()`, `getRelatedEvents()`, dan `getEventBySlug()`.
- Halaman detail merender `NotFound` untuk slug yang tidak dikenal.

Pemilihan bahasa dijelaskan di [Multibahasa](/docs/multilanguage); animasi dijelaskan di [Animasi](/docs/motion).

:::warning
Array `guestStars` dan `support` pada data acara adalah placeholder. Jangan tampilkan nama, peran, atau foto mereka sebagai informasi yang terverifikasi.
:::
