# Portfolio 3D Template

Pakai kode dari proyek **Portfolio 3D** di galeri Depoizon untuk menjelajahi ruang Three.js melalui scroll dan menu navigasi. Profil dan gambar di template memakai data contoh.

![Adegan awal dari aplikasi yang dijalankan](docs/preview.webp)

## Menjalankan proyek

1. Klon repo dan masuk ke folder `portfolio-3d-template`.
2. Pakai Node.js 22 atau lebih baru. Jalankan `npm ci`.
3. Jalankan `npm run dev`. Buka alamat lokal yang dicetak Vite.
4. Gulir atau gunakan menu untuk berpindah ruang. Aktifkan WebGL untuk melihat adegan 3D.

## Kustomisasi dan publikasi

- Ubah profil, perjalanan, keahlian dan tautan di `src/config/profile.js`. Isi `email` untuk menampilkan formulir yang membuka aplikasi email.
- Ganti gambar di `public/assets/demo/`. Kredit model ada di `public/assets/credits/ASSET_CREDITS.md`.
- Ubah judul tab dan deskripsi di `index.html`.
- Jalankan `npm run build` dan `npm run preview`. Unggah isi `dist/` ke hosting statis.
