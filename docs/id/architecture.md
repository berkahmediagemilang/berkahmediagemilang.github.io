# Arsitektur

## Entri dan provider

`src/main.jsx` merender aplikasi di dalam `StrictMode`, dengan `LanguageProvider` sebagai pembungkus `RouterProvider`. Urutan ini penting karena komponen halaman memanggil `useLanguage()` untuk memilih teks dan format tanggal.

```jsx
<StrictMode>
  <LanguageProvider>
    <RouterProvider router={router} />
  </LanguageProvider>
</StrictMode>
```

## Router

`src/app/router.jsx` memakai `createBrowserRouter`. Nilai `basename` diambil dari `import.meta.env.BASE_URL` dengan membuang garis miring di akhir, sehingga cocok dengan akar `/` saat lokal dan `/<repo>/` saat di GitHub Pages.

| Rute | Komponen |
| --- | --- |
| `/` | `Home` |
| `/about-us` | `AboutUs` |
| `/about-us/our-team` | `OurTeam` |
| `/services`, `/services/:slug` | `Services`, `ServiceDetail` |
| `/event`, `/event/:slug` | `Event`, `EventDetail` |
| `/portfolio` | `<Navigate to="/event" replace />` |
| `/contact` | `Contact` |
| `/privacy`, `/terms` | `PrivacyPolicy`, `TermsCondition` |
| `/help`, `/faq` | `Help`, `FAQ` |
| `/bandingkan` | `Compare` |
| `*` | `NotFound` |

Semua halaman didefinisikan sebagai `Component: lazy(() => import('@/pages/...'))`, kecuali redirect `/portfolio`. Akibatnya, kode dan bundle bahasa tiap halaman masuk ke chunk sendiri dan hanya diambil saat rute itu dibuka. Konfigurasi `rolldownOptions` di `vite.config.js` mengelompokkan kode vendor ke enam grup agar cache tetap stabil.

## Layout induk

Rute akar memakai `MainLayout`, yang menyediakan:

- tautan lompat ke `#main` untuk keyboard dan pembaca layar;
- `SiteHeader` berisi navigasi utama, pemilih bahasa, tombol kontak, dan menu seluler;
- `<main id="main" className="page-enter">` dengan `Suspense` dan `RouteFallback` saat chunk halaman dimuat;
- `Footer` dengan tautan halaman, layanan, bantuan, dan media sosial;
- efek `useEffect` yang menggulir ke hash bila ada, atau ke bagian atas halaman saat path berubah.

`key={location.pathname}` pada elemen `main` membuat animasi `page-enter` diputar ulang setiap kali rute berpindah.

## Alur bahasa

`LanguageProvider` membaca kunci `bmg-language` dari `localStorage`. Hanya `en` dan `zh` yang diterima dari penyimpanan; nilai lain jatuh kembali ke `id`. Nilai aktif juga ditulis ke `document.documentElement.lang`.

Setiap halaman memanggil:

```js
const t = useStrings({ id, en, zh })
```

`useStrings` mengambil `bundle[language] ?? bundle.id`, sehingga teks tidak pernah kosong meski satu bahasa belum diterjemahkan. Karena bundle diimpor langsung oleh halaman, teks ikut masuk ke chunk halaman tersebut. Untuk data katalog, helper `localized(field, language)` memilih field `{ id, en, zh }`; `formatEventDate` menyesuaikan format tanggal acara.

## Data dan animasi

`services.js` dan `events.js` menjadi satu sumber konten untuk daftar, halaman detail, beranda, dan footer. Halaman rincian memakai `getServiceBySlug` atau `getEventBySlug`; bila slug tidak ditemukan, komponen `NotFound` yang dirender.

Gerak dibangun dari `motion/react` (`useInView`, `useReducedMotion`, `AnimatePresence`), `react-countup` untuk angka statistik, dan `react-fast-marquee` untuk dua baris logo klien di beranda. Rinciannya ada di [Fitur: animasi](/features/motion).
