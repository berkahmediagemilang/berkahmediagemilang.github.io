# Tentang Kami (`/about-us`)

Halaman ini dirender oleh `src/pages/AboutUs.jsx`. Seperti halaman dalam lainnya, halaman ini diawali `PageHero` dengan foto sampul dan breadcrumb Beranda › Tentang Kami.

## Struktur konten

1. **Siapa kami** — narasi pembuka bersebelahan dengan foto kegiatan.
2. **Statistik** — empat angka dalam satu kartu, masing-masing memakai `AnimatedCounter`.
3. **Tim** — ringkasan singkat dengan tombol `Lihat tim kami` yang mengarah ke `/about-us/our-team`.
4. **Visi dan misi** — kutipan visi berbentuk `figure`, diikuti tiga kartu misi.
5. **Nilai** — lima kartu nilai; tiga kartu pertama menempati dua kolom pada layar sedang, sisanya tiga kolom.
6. **CTA** — ajakan mempelajari layanan dengan tombol ke `/services`.

Ikon untuk statistik, misi, dan nilai dipetakan berdasarkan posisi (`statIcons`, `missionIcons`, `valueIcons`), sedangkan teksnya seluruhnya berasal dari bundle `about-us`.

## Lokalisasi

Komponen memanggil `useStrings({ id, en, zh })` dengan bundle `src/i18n/locale/{id,en,zh}/about-us.js`. Judul yang memiliki bagian aksen dipecah memakai `title.replace(titleAccent, '')` agar bagian tersebut dapat diberi warna `text-accent-600` atau `text-accent-400` tanpa kehilangan terjemahan.

## Catatan teknis

Halaman ini tidak memiliki state lokal. Foto sampul, foto kegiatan, dan foto tim memakai URL Unsplash yang ditulis sebagai konstanta di dalam komponen. Angka statistik tetap terbaca sebelum animasi selesai karena `AnimatedCounter` menampilkan nilai akhir bila pengguna memilih pengurangan gerak.

## Terkait

- [Tim Kami](/pages/our-team) — profil anggota dan detail modal
- [Layanan](/pages/services) — enam layanan yang ditawarkan
- [Kontak](/pages/contact) — formulir dan informasi alamat
