# Animasi

Animasi terbagi antara pustaka `motion`, keyframe CSS, dan linimasa `IntersectionObserver`. Tidak ada hook reveal bersama di sumber yang tersimpan di git; hook lama hanya ada di arsip `classic/` yang masuk gitignore.

## Sekilas

| Paket | Penggunaan |
| --- | --- |
| `motion` (`motion/react`) | `motion`, `AnimatePresence`, `useInView`, `useReducedMotion` |
| `react-countup` | Statistik lewat `AnimatedCounter.jsx` |
| `react-fast-marquee` | Dua baris logo klien di halaman Beranda |

## Masuk dan transisi

`MainLayout` menerapkan kelas `.page-enter` pada `<main>`, dengan kunci `location.pathname`, sehingga setiap perpindahan halaman memudar dan mengangkat konten sejauh 8px. Keyframe `rise` memakai angkat lebih besar, 16px, untuk elemen masuk lainnya.

[Halaman Event](/pages/event) membungkus grid-nya dengan `AnimatePresence mode="wait"` yang dikunci oleh filter dan halaman, serta menyusun masuknya kartu bertahap. [Pemilih bahasa](/docs/multilanguage) menganimasikan dropdown-nya dengan `AnimatePresence` dan `motion.div`.

## Efek berbasis tampilan

- [Layanan](/pages/services) memakai `useInView(ref, { once: true, amount: 0.2 })` untuk menampilkan linimasa pendekatan, dengan `useReducedMotion()` sebagai jalan pintas.
- [Beranda](/pages/home) dan [Event](/pages/event) mengamati elemen `[data-timeline-group]` untuk menampilkan grup tahun, plus listener scroll untuk garis progres linimasa.
- Statistik di Beranda dan [Tentang kami](/pages/about-us) bertambah dengan `AnimatedCounter`.

## Marquee dan carousel

Beranda menampilkan dua baris `Marquee`: baris atas bergerak ke kiri dengan kecepatan 42, baris bawah yang lebih kecil bergerak ke kanan dengan kecepatan 36, keduanya berhenti saat dihover. Bagian karya dan lapangan memakai gulir horizontal native dengan `scrollBy({ behavior: 'smooth' })` dan CSS scroll snapping, bukan pustaka carousel.

## Mengurangi gerak

`src/assets/css/animations.css` punya blok `prefers-reduced-motion: reduce`: `scroll-behavior` menjadi `auto`, dan durasi animasi serta transisi turun ke `0.01ms`. Komponen yang memakai `useReducedMotion()` juga melewati reveal berbasis tampilan. Nilai token dan keyframe dijelaskan di [Sistem desain](/docs/design-system).
