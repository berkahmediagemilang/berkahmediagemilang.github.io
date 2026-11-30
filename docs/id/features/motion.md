# Animasi dan gerak

Gerak pada aplikasi berasal dari tiga lapisan: pustaka `motion/react`, komponen pendukung berbasis `react-countup` dan `react-fast-marquee`, serta keyframes CSS. Tidak ada hook `useScrollReveal.js` di `src/`; hook semacam itu hanya ada di arsip `classic/` yang gitignored.

## Motion React

Pustaka `motion/react` dipakai untuk:

| Kegunaan | Lokasi |
| --- | --- |
| `useInView` | Mengungkap linimasa pendekatan di `/services`, angka statistik, dan transisi masuk elemen |
| `useReducedMotion` | Melewati animasi bila pengguna memilih pengurangan gerak |
| `AnimatePresence` | Transisi grid acara saat filter atau halaman berubah, serta dropdown pemilih bahasa |
| `motion.div`, `motion.create(Link)` | Kartu acara dengan efek muncul bertahap |

Dropdown bahasa memakai transisi 0,15 detik dengan perpindahan vertikal delapan piksel. Kartu acara memakai transisi 0,28–0,30 detik dengan jeda bertahap menurut indeks kartu.

## Angka dan marquee

`AnimatedCounter.jsx` membungkus `CountUp` dari `react-countup`. Komponen ini hanya memulai hitungan ketika elemen masuk viewport, atau langsung menampilkan nilai akhir bila `useReducedMotion()` aktif. Nilai akhir selalu tersedia di markup, sehingga angka tidak tersembunyi bila observer tidak pernah berjalan.

Beranda memakai dua baris `react-fast-marquee`: satu bergerak ke kiri dengan kecepatan 42, satu lagi ke kanan dengan kecepatan 36 dan disembunyikan dari pembaca layar. Keduanya berhenti saat kursor berada di atasnya.

## CSS keyframes

`src/assets/css/animations.css` mendefinisikan `rise`, `page-enter`, `menu-in`, dan `loader-spin`. Kelas `page-enter` dipakai elemen `main` di `MainLayout` dan diputar ulang setiap path berubah karena nilai `key={location.pathname}`.

Blok `@media (prefers-reduced-motion: reduce)` menetapkan durasi animasi dan transisi menjadi `0.01ms` untuk seluruh elemen. Ini melengkapi pemeriksaan `useReducedMotion()` di komponen React sehingga pengalaman tetap dapat diakses.

## CSS modal dan stepper

`src/assets/css/motion.css` berisi `fade-in` dan `modal-in` untuk modal [Tim Kami](/pages/our-team), sementara `src/assets/css/process.css` mengatur tampilan `ProcessStepper` di beranda. Keduanya diimpor berurutan dari `src/index.css`.

## Terkait

- [Arsitektur](/architecture) — alur data dan layout tempat animasi dipasang
- [Styling](/styling) — urutan impor CSS dan lapisan komponen
