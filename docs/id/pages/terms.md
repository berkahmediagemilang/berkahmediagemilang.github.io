# Syarat dan Ketentuan (`/terms`)

Halaman ini dirender oleh `src/pages/TermsCondition.jsx`. Teks ketentuan berada di bundle `terms` untuk Bahasa Indonesia, Inggris, dan Mandarin.

## Struktur dokumen

| Elemen | Keterangan |
| --- | --- |
| PageHero | Judul halaman, breadcrumb Beranda › Syarat dan Ketentuan |
| Meta | Label ruang lingkup dan jumlah bagian dari `sectionCount` |
| Daftar isi | Anchor `#terms-1` sampai `#terms-5`, dengan nomor dua digit |
| Bagian | Lima `.doc-section`, masing-masing berisi ikon, judul, dan satu paragraf |
| Tautan akhir | Tombol ke `/contact` dan tautan ke `/privacy` |

Ikon memakai pemetaan posisi `sectionIcons = [ScrollText, FileText, Link2, ShieldAlert, RefreshCw]`. Judul bagian yang diawali nomor dipangkas memakai `shortTitle()` sebelum ditampilkan di daftar isi.

## Catatan

Halaman ini memakai gaya yang sama dengan halaman [Kebijakan privasi](/pages/privacy), khususnya `.doc-layout`, `.doc-toc`, dan `.doc-section` dari `src/assets/css/docs.css`. Konten tidak ditulis langsung di komponen, sehingga pembaruan ketentuan cukup dilakukan pada bundle bahasa.

## Lokalisasi

Jumlah bagian dan anchor daftar isi dihitung dari array `sections` pada bundle aktif. Bila satu bahasa belum memiliki terjemahan, `useStrings()` jatuh kembali ke bundle Bahasa Indonesia, seperti halaman lainnya.

Untuk pertanyaan terkait ketentuan, halaman mengarahkan pengunjung ke [Kontak](/pages/contact).
