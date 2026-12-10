# Deployment

Aplikasi dipublikasikan ke GitHub Pages oleh sebuah workflow saat push ke `main`, dengan opsi `workflow_dispatch` manual. Dokumentasi dibangun terpisah dan tidak dipublikasikan.

## Sekilas

| Item | Nilai |
| --- | --- |
| Workflow | `.github/workflows/deploy.yml` |
| Sumber | GitHub Actions, bukan cabang |
| Artefak aplikasi | `dist/` |
| Fallback SPA | `dist/404.html` disalin dari `index.html` |
| Situs live | [berkahmediagemilang.github.io](https://berkahmediagemilang.github.io/) |

```mermaid
flowchart LR
  A["push ke main / manual"] --> B["turunkan BASE_PATH"]
  B --> C["npm ci"]
  C --> D{"classic/ ada?"}
  D -- ya --> E["bangun classic"]
  D -- tidak --> F["npm run build"]
  E --> F
  F --> G["salin index.html ke 404.html"]
  G --> H["unggah dist/"]
  H --> I["deploy-pages@v4"]
```

## Job build

Job `build` berjalan di `ubuntu-latest` dengan izin `contents: read`, `pages: write`, dan `id-token: write`. Grup konkurensi `pages` dengan `cancel-in-progress: true` menyisakan hanya run terbaru.

1. Checkout dengan `actions/checkout@v4`.
2. Turunkan `BASE_PATH` dari `GITHUB_REPOSITORY`: nama yang diakhiri `.github.io` memakai `/`; nama lain memakai `/<repo>/`.
3. Siapkan Node 22 dengan cache npm lewat `actions/setup-node@v4`.
4. Pasang dengan `npm ci`.
5. Bangun `classic/` hanya jika folder yang masuk gitignore itu ada.
6. Bangun aplikasi dengan `npm run build`; Vite membaca `BASE_PATH`.
7. Salin `dist/index.html` ke `dist/404.html` agar tautan dalam terselesaikan sebagai SPA.
8. Unggah `dist/` dengan `actions/upload-pages-artifact@v3`.

Job `deploy` bergantung pada `build`, berjalan di environment `github-pages`, dan mempublikasikan dengan `actions/deploy-pages@v4`. Pages harus dikonfigurasi dengan sumber **GitHub Actions**.

## Build dokumentasi

```bash
npm run docs:build
npm run docs:preview
```

VitePress memakai `docs/.vitepress/config.js`, membaca `docs/`, melayani Bahasa Indonesia di `/` dan Inggris di `/en/`, serta menulis `docs/.vitepress/dist/`.

:::warning
`docs/.vitepress/dist/` adalah artefak build yang masuk gitignore. Ini bukan folder `dist/` yang diunggah ke Pages, dan workflow deploy tidak membangun dokumentasi.
:::

## Pemeriksaan produksi lokal

```bash
BASE_PATH=/bmg/ npm run build
npm run preview
```

Pakai garis miring di akhir agar cocok dengan jalur Pages. Lihat [Konfigurasi](/docs/configuration) untuk pengaturan Vite yang memakainya, dan [Pemecahan masalah](/docs/troubleshooting) jika aset gagal dimuat.
