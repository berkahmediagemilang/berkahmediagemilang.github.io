# Bandingkan (`/bandingkan`)

Halaman tinjauan yang ditautkan dari footer situs. Menempatkan build classic yang diarsipkan di samping situs saat ini dalam dua iframe, dengan pemilih halaman dan perangkat.

## Yang bisa ditemukan

| Kontrol | Pilihan |
| --- | --- |
| Halaman | Beranda, Tentang kami, Layanan, Acara, Kontak — dengan `aria-pressed` |
| Perangkat | Desktop atau Mobile; mobile membatasi bingkai menjadi 390px |

| Pilihan | Bingkai classic | Bingkai saat ini |
| --- | --- | --- |
| Beranda | `/classic/#/` | `/` |
| Tentang kami | `/classic/#/about-us` | `/about-us` |
| Layanan | `/classic/#/services` | `/services` |
| Acara | `/classic/#/portfolio` | `/event` |
| Kontak | `/classic/#/contact` | `/contact` |

Setiap keterangan punya tautan "Buka penuh" yang membuka target yang sama di tab baru dengan `rel="noreferrer"`.

## Tautan ke mana

- [Acara](/pages/event) — rute saat ini yang menggantikan halaman `portfolio` classic.
- [Deployment](/docs/deployment) — mengapa build classic bisa tidak ada.
- [Struktur proyek](/docs/project-structure) — letak arsip di lokal.

## Draf atau batasan

`classic/` masuk gitignore dan biasanya tidak ada di CI, sehingga bingkai classic menampilkan respons 404 Pages di produksi. Build arsip mempertahankan nama rute aslinya.

**Untuk maintainer**

- **Route:** `/bandingkan` → `src/pages/Compare.jsx`, dimuat lazy lewat `src/app/router.jsx`.
- **Copy:** bundle `compare` via `useStrings({ id, en, zh })`; tanpa data katalog.
- **Data:** tidak ada; target bingkai adalah konstanta lokal di komponen.
- **SEO:** judul dan tag OG global di `index.html`; tidak ada metadata per rute.
