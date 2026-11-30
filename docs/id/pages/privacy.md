# Kebijakan Privasi (`/privacy`)

Halaman ini dirender oleh `src/pages/PrivacyPolicy.jsx` dan memuat kebijakan privasi yang dikelola sepenuhnya dari bundle `privacy` untuk tiga bahasa.

## Struktur dokumen

- **Meta** — tanggal berlaku (`effectiveDate`) dan jumlah bagian (`sectionCount` dengan pengganti `{count}`).
- **Daftar isi** — navigasi samping `.doc-toc` dengan anchor `#privacy-1` sampai `#privacy-9`. Nomor di depan judul dihapus dengan `shortTitle()` agar daftar tetap rapi.
- **Sembilan bagian** — setiap bagian memakai `.doc-section`, ikon dari pemetaan `sectionIcons` berdasarkan `section.id`, judul, paragraf, serta daftar opsional.

Ikon dipilih berdasarkan id bagian, sedangkan teks berada di locale bundle. Pemisahan ini mencegah judul dan ikon menjadi tidak sinkron saat terjemahan diubah.

## Tautan bawah halaman

Tiga tautan tersedia: tombol ke `/contact`, tautan `mailto:hello@bmg.co.id`, dan versi statis ke `${import.meta.env.BASE_URL}privacy-policy.html`. Versi statis berguna bila berkas HTML statis ikut disertakan dalam build; jalurnya mengikuti base path aplikasi.

## Gaya

Kelas `.doc-meta`, `.doc-layout`, `.doc-sidebar`, `.doc-section`, dan `.doc-list` berasal dari `src/assets/css/docs.css`. Halaman ini memakai `PageHero` biasa dan tidak menyimpan state lokal selain turunan dari bundle melalui `useMemo`.

## Lokalisasi

Seluruh judul, paragraf, dan daftar berasal dari bundle `privacy`. Jumlah bagian dihitung dari panjang array `sections`, sehingga perubahan pada bundle tidak perlu diikuti oleh perubahan angka di komponen. Anchor daftar isi juga dibuat dari indeks, bukan dari teks terjemahan.

## Terkait

- [Syarat dan ketentuan](/pages/terms) — lima bagian ketentuan penggunaan
- [Bantuan](/pages/help) — akses ke kontak dan FAQ
