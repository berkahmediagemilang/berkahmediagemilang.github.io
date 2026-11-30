# Tim Kami (`/about-us/our-team`)

Halaman ini dirender oleh `src/pages/OurTeam.jsx`. Breadcrumb-nya adalah Beranda › Tentang Kami › Tim Kami, dan memakai `PageHero` dengan foto tim.

## Daftar anggota

Komponen `teamMeta` berisi 13 entri. Sepuluh entri pertama memakai foto potret dari Unsplash; tiga entri terakhir memakai inisial (GP, MA, SW) sebagai pengganti foto. Nama, peran, bio, dan detail berasal dari bundle `our-team` per bahasa, lalu digabung dengan metadata melalui:

```js
const team = t.team.map((member, i) => ({ ...teamMeta[i], ...member }))
```

Kartu ditampilkan dalam grid responsif dua kolom pada layar kecil, tiga kolom pada layar sedang, dan empat kolom pada layar besar. Setiap kartu memiliki tombol detail.

## Modal detail

Ketika tombol detail ditekan, komponen menyimpan anggota yang dipilih dan elemen pemicunya. Modal dirender dengan `createPortal(..., document.body)` agar tidak terikat pada tata letak halaman. Modal memuat foto atau inisial, nama, peran, bio lengkap, daftar fokus, dan tombol ke `/contact`.

Perilaku aksesibilitas yang diterapkan:

- `role="dialog"` dan `aria-modal="true"` dengan `aria-labelledby`;
- tombol tutup menerima fokus saat modal dibuka;
- tombol `Escape` menutup modal;
- `document.body.style.overflow` dikunci saat modal terbuka dan dikembalikan saat ditutup;
- fokus dikembalikan ke tombol pemicu semula.

## CTA

Bagian penutup mengajak pengunjung menghubungi BMG dan mengarah ke halaman [Kontak](/pages/contact).
