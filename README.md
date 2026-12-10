# Portfolio 3D Template

Portfolio satu halaman dengan objek 3D yang bisa diputar. Profil, daftar karya, dan kontak menggunakan placeholder sehingga template siap diisi dari awal.

![Halaman awal template dengan nama contoh dan objek torus 3D berwarna hijau](docs/preview.webp)

## Jalankan dan coba

Gunakan Node.js 20 atau lebih baru. Jalankan dari folder repo.

```bash
npm install
npm run dev
```

Buka alamat yang dicetak Vite. Pada desktop, seret objek untuk memutar dan gulir untuk memperbesar. Pada layar sentuh, seret dengan satu jari dan cubit untuk zoom. Browser perlu WebGL untuk menampilkan objek.

## Bagian yang bisa disesuaikan

| File | Yang bisa diubah |
| --- | --- |
| `index.html` | Judul dokumen, nama, ringkasan profil, daftar proyek, tautan demo dan kontak. |
| `scene.js` | `TorusKnotGeometry` menentukan bentuk. Material menentukan warna. Kamera, lampu, dan `OrbitControls` menentukan tampilan dan interaksi. |
| `package.json` | Dependensi lokal dan skrip Vite. |

Tambahkan foto karya di `public/images/` dan gunakan jalur relatif seperti `./images/demo.webp` pada HTML. Sertakan teks alternatif yang menggambarkan hasil karya.

## Build untuk hosting statis

```bash
npm run build -- --base=./
```

Terbitkan folder `dist/` melalui alur deployment hosting statis. Untuk GitHub Pages, gunakan workflow yang mengunggah hasil build sebagai artefak Pages.
