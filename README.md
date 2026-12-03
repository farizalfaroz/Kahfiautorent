# CV. Kahfi Autorent — Website

Situs satu halaman untuk **CV. Kahfi Autorent**, rental mobil di Tanjung Redeb, Berau, Kalimantan Timur.
Dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework, tanpa library, tanpa CDN.
Seluruh font dan gambar di-host sendiri (self-hosted).

## Struktur

```
index.html              halaman utama
sewa-mobil-lepas-kunci-berau/    halaman layanan
sewa-mobil-dengan-driver-berau/  halaman layanan
sewa-hiace-berau/       halaman unit
sewa-innova-berau/      halaman unit
404.html                halaman tidak ditemukan
robots.txt              aturan crawler + penunjuk sitemap
sitemap.xml             peta situs (1 URL)
.htaccess               HTTPS, kompresi, cache, keamanan, 404
assets/
  css/style.css         satu-satunya stylesheet
  js/app.js             menu HP, lightbox galeri, header
  fonts/                Inter + Barlow Condensed (woff2, subset latin)
  img/
    mobil/              12 foto armada 800×800
    galeri/             15 thumbnail + versi besar
    klien/              24 logo klien
    hero-800.webp       gambar hero (LCP)
    hero-1080.webp
    og-image.jpg        preview WhatsApp/Facebook 1200×630
favicon.ico
favicon-32.png
apple-touch-icon.png
icon-512.png
```

## Melihat di komputer sendiri

Buka `index.html` langsung di browser, atau jalankan server statis:

```bash
python -m http.server 8000
```

lalu buka `http://localhost:8000`.

## Deploy

1. **Aktifkan SSL** (Let's Encrypt / AutoSSL di cPanel) untuk `kahfiautorent.web.id`.
2. Unggah seluruh isi folder ini ke `public_html`.
3. Baru setelah SSL aktif, pastikan `.htaccess` ikut terunggah — berkas itu memaksa
   `http → https` dan `www → tanpa www`. Kalau diunggah sebelum SSL aktif, situs bisa tidak terbuka.
4. Daftarkan domain di **Google Search Console**, kirim `sitemap.xml`, minta pengindeksan halaman utama.

Hosting statis tanpa Apache boleh mengabaikan `.htaccess`.

## Catatan teknis

- Warna, tipografi, dan ukuran diambil dari artboard FigCraft `Desain V. Kahfi Autorent.figcraft`.
- Palet merah `#D91A17` dipakai untuk aksi saja; kontras teks sudah diuji (≥ 4,5:1).
- `prefers-reduced-motion` dihormati.
- Bagian FAQ memakai `<details>` (tanpa JavaScript) dan skema `FAQPage`.
- Font Inter & Barlow Condensed berlisensi SIL Open Font License 1.1.

Panduan proyek lengkap ada di [`PANDUAN-PROYEK.md`](PANDUAN-PROYEK.md).
