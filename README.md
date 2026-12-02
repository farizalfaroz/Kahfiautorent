# CV. Kahfi Autorent — Website

Situs satu halaman untuk **CV. Kahfi Autorent**, rental mobil di Tanjung Redeb, Berau, Kalimantan Timur.
Dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework, tanpa library, tanpa CDN.
Seluruh font dan gambar di-host sendiri (self-hosted).

## Struktur

```
index.html              halaman utama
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

## Yang masih menunggu keputusan pemilik

1. **Domain** — semua penanda `https://DOMAIN-ANDA` di `index.html`, `robots.txt`, dan `sitemap.xml`
   perlu diganti setelah domain ditentukan.
2. **URL profil Facebook** — sekarang memakai tautan pencarian sebagai penanda.
3. **Hosting** — `.htaccess` disiapkan untuk Apache/cPanel; hosting statis tidak memerlukannya.

## Catatan teknis

- Warna, tipografi, dan ukuran diambil dari artboard FigCraft `Desain V. Kahfi Autorent.figcraft`.
- Palet merah `#D91A17` dipakai untuk aksi saja; kontras teks sudah diuji (≥ 4,5:1).
- `prefers-reduced-motion` dihormati.
- Bagian FAQ memakai `<details>` (tanpa JavaScript) dan skema `FAQPage`.
- Font Inter & Barlow Condensed berlisensi SIL Open Font License 1.1.

Panduan proyek lengkap ada di [`PANDUAN-PROYEK.md`](PANDUAN-PROYEK.md).
