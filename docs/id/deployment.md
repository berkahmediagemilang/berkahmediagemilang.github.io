# Deployment

Situs dipublish ke GitHub Pages melalui `.github/workflows/deploy.yml` pada repositori `berkahmediagemilang/berkahmediagemilang.github.io`. Alamat produksinya adalah `https://berkahmediagemilang.github.io/`.

## Pemicu dan izin

Workflow berjalan saat ada `push` ke cabang `main` dan saat dijalankan manual lewat `workflow_dispatch`. Izin yang diberikan adalah `contents: read`, `pages: write`, dan `id-token: write`. Konkurensi memakai grup `pages` dengan `cancel-in-progress: true`, sehingga hanya satu deploy berjalan dan run terbaru yang menang.

## Langkah build

1. `actions/checkout@v4` mengambil kode.
2. Langkah *Derive BASE_PATH* membaca `GITHUB_REPOSITORY`. Jika nama repo berakhir dengan `.github.io`, `BASE_PATH=/`; selain itu `BASE_PATH=/<repo>/`. Nilai ini ditulis ke `$GITHUB_ENV`.
3. `actions/setup-node@v4` memasang Node 22 dan mengaktifkan cache npm.
4. `npm ci` memasang dependensi sesuai lockfile.
5. Jika folder `classic/` ada, `npm run build:classic` dijalankan; bila tidak ada, langkah ini dilewati. Folder tersebut tidak ikut ter-commit saat ini.
6. `npm run build` menghasilkan situs utama di `dist/` dengan base path dari langkah kedua.
7. `cp dist/index.html dist/404.html` menyediakan fallback SPA agar tautan langsung seperti `/about-us` tetap membuka aplikasi.
8. `actions/configure-pages@v5`, lalu `actions/upload-pages-artifact@v3` dengan jalur `dist`.
9. Job `deploy` memakai `actions/deploy-pages@v4` pada environment `github-pages` dan menerbitkan URL halaman.

:::warning
Di pengaturan repositori, *Source* GitHub Pages harus di-set ke **GitHub Actions**. Jika masih memakai cabang, artifact dari workflow tidak akan dipublish.
:::

## Path dan rute

Karena `basename` router berasal dari `import.meta.env.BASE_URL`, rute seperti `/services/:slug` bekerja baik di akar maupun di subpath project site. Salinan `404.html` penting karena GitHub Pages mengembalikan berkas itu untuk jalur yang tidak dikenal; aplikasi lalu mengambil alih navigasinya.

## Dokumentasi

Build dokumentasi terpisah dari build situs:

```bash
npm run docs:build
npm run docs:preview
```

Rspress membaca `rspress.config.ts`, sumber dari `docs/id/` dan `docs/en/`, lalu menulis hasil ke `doc_build/`. Folder ini bukan bagian dari artifact `dist/` yang di-upload workflow di atas. Untuk melihat perubahan dokumentasi secara langsung, jalankan `npm run docs:dev`.
