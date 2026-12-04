# PANDUAN PROYEK: Website CV. Kahfi Autorent

> Panduan ini adalah **acuan utama** untuk membangun website rental mobil CV. Kahfi Autorent.
> Siapa pun yang mengerjakan (AI atau manusia) wajib membaca seluruh dokumen ini sebelum menulis kode.
> Pemilik proyek **tidak menulis kode**: semua kode dikerjakan AI, pemilik hanya me-review hasil visual dan memberi catatan.

Versi dokumen: 1.0, dibuat 30 November 2026. Status proyek: **tahap desain (rancangan kasar sudah ada, menunggu review).**

---

## 1. Ringkasan proyek

| Item | Isi |
|---|---|
| Nama usaha | CV. Kahfi Autorent (tagline logo: *Car Rental Solution*) |
| Jenis usaha | Rental mobil |
| Layanan | **Lepas Kunci** atau **Dengan Driver Profesional** |
| Jenis website | Satu halaman utama (landing page) statis |
| Teknologi | HTML + CSS + JavaScript murni, **tanpa framework** |
| Prioritas | 1) Kecepatan, 2) SEO agar mudah ditemukan di Google, 3) Tampilan profesional |
| Konversi utama | Calon penyewa menekan tombol Booking dan masuk ke WhatsApp admin dengan pesan terisi otomatis |
| Perangkat | Wajib responsive untuk PC dan HP |
| Bahasa situs | Bahasa Indonesia |

### Desain acuan
Kanvas desain **"Desain Web CV. Kahfi Autorent"** berisi dua artboard: *Beranda - PC* (1440 px) dan *Beranda - HP* (390 px). Jika ada selisih antara dokumen ini dan desain yang sudah disetujui pemilik, **desain yang disetujui pemilik yang menang**, lalu dokumen ini diperbarui.

---

## 2. Ketentuan wajib dari pemilik

Delapan ketentuan ini tidak boleh dilanggar atau dikurangi.

1. **12 mobil** tampil lengkap dengan harga (format ringkas: `350K`). Setiap mobil punya **card booking** yang otomatis mengarah ke WhatsApp dengan teks berisi nama mobil tersebut.
2. Nama rental ditulis persis: **CV. Kahfi Autorent**.
3. Layanan: **Lepas Kunci** atau **Dengan Driver Profesional**.
4. Ada **card khusus sosial media**: Instagram, Facebook, dan **WhatsApp 2 admin**.
5. **Syarat dan ketentuan TIDAK diperlihatkan** di website (lihat aturan di bagian 10).
6. **Galeri maksimal 15 gambar**.
7. Menampilkan **klien corporate** (logo atau nama).
8. **Responsive** di PC dan HP.

---

## 3. Data yang harus disiapkan pemilik

Bahan di bawah ini harus lengkap sebelum tahap build. Selama belum ada, gunakan placeholder yang jelas (contoh: `Rp xxx.000`, `[Kota]`) dan **jangan mengarang data**.

### 3.1 Identitas dan kontak
- [ ] Kota / area layanan utama: `[Kota]`
- [x] Alamat garasi: Jalan Mangga 3 (ujung), Karang Ambun, Kec. Tj. Redeb, Kabupaten Berau, Kalimantan Timur 77315 — **disamakan dengan Google Business Profile**
- [x] Jam operasional: 24 jam
- [x] Nomor kontak **Riky**: 082326099364 (tautan WhatsApp: `6282326099364`)
- [x] Nomor kontak **Nursita**: 082153214949 (tautan WhatsApp: `6282153214949`)
- [x] Instagram: `@kahfi_autorent`
- [x] Facebook: `Kahfi Autorent Berau`
- [x] Tautan lokasi Google Maps: https://maps.app.goo.gl/pkURJCHiTp6HC5M69?g_st=ac
- [ ] Link Google Business Profile (jika sudah ada)
- [x] Domain website final: **https://kahfiautorent.web.id** (canonical, og:url, sitemap, robots). Versi `www` dan `http` dialihkan 301 ke bentuk ini lewat `.htaccess`.
- [ ] File logo asli (idealnya SVG atau PNG transparan)

### 3.2 Armada (12 tipe, 25 unit)

Total unit fisik 25 buah yang tersebar pada 12 tipe di bawah. Situs menulis “25 unit siap jalan”; kartu armada menampilkan 12 tipe.

Harga ditampilkan sebagai **harga mulai dari** dengan format ringkas (satuan K), misalnya `350K`.

| No | Nama mobil | Harga mulai dari | Foto |
|---|---|---|---|
| 1 | Agya | 350K | `01-agya-800.webp` |
| 2 | Brio | 350K | `02-brio-800.webp` |
| 3 | Avanza facelift | 350K | `03-avanza-facelift-800.webp` |
| 4 | New Avanza | 400K | `04-new-avanza-800.webp` |
| 5 | Rush / Terios | 450K | `05-rush-terios-800.webp` |
| 6 | Xpander | 500K | `11-xpander-800.webp` |
| 7 | Innova Reborn | 550K | `06-innova-reborn-800.webp` |
| 8 | Innova Zenix | 700K | `07-innova-zenix-800.webp` |
| 9 | Triton | 1.700K | `08-triton-800.webp` |
| 10 | Hilux | 1.700K | `09-hilux-800.webp` |
| 11 | Hiace | 2.200K | `12-hiace-800.webp` |
| 12 | Fortuner | 2.500K | `10-fortuner-800.webp` |

Tersedia **sewa harian, mingguan, dan bulanan**. Di PC grid armada 4 kolom (12 kartu = 3 baris).

### 3.3 Foto
- [ ] 1 foto hero (mobil unggulan)
- [ ] 10 foto mobil (satu per mobil, sudut seragam, latar bersih)
- [ ] Maksimal **15** foto galeri (kegiatan, armada, serah terima, pelanggan dengan izin)

### 3.4 Klien corporate
- [ ] Daftar nama perusahaan / instansi klien
- [ ] 12 logo klien (SVG atau PNG transparan), 6 logo untuk setiap baris; **hanya yang sudah mendapat izin ditampilkan**

---

## 4. Teknologi dan struktur file

### 4.1 Aturan teknologi
- HTML5, CSS3, JavaScript murni (ES6). **Dilarang**: framework (React, Vue, Astro, dsb), Tailwind, Bootstrap, jQuery, slider/carousel library, icon font.
- **Dilarang** memuat aset dari CDN atau layanan pihak ketiga (Google Fonts, Font Awesome, dsb). Semua file di-*host* sendiri.
- Tanpa langkah build. Hasil akhir berupa folder yang siap diunggah ke hosting statis atau cPanel.
- Satu file CSS, satu file JS kecil.

### 4.2 Struktur folder
```
kahfi-autorent/
├── index.html
├── rental-mobil-tanjung-redeb/index.html
├── sewa-mobil-bandara-berau/index.html
├── sewa-mobil-lepas-kunci-berau/index.html
├── sewa-mobil-dengan-driver-berau/index.html
├── sewa-mobil-untuk-proyek-berau/index.html
├── sewa-mobil-bulanan-berau/index.html
├── sewa-avanza-berau/index.html
├── sewa-hiace-berau/index.html
├── sewa-innova-berau/index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── .htaccess
├── favicon.ico
├── site.webmanifest
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   ├── fonts/
│   │   ├── inter-var-latin.woff2
│   │   ├── barlow-condensed-700-latin.woff2
│   │   └── barlow-condensed-800-latin.woff2
│   └── img/
│       ├── logo.webp              (logo transparan untuk latar gelap)
│       ├── logo.svg               (jika tersedia)
│       ├── og-image.jpg           (1200x630, untuk preview WhatsApp/Facebook)
│       ├── hero-800.webp
│       ├── hero-1200.webp
│       ├── mobil/                 (10 foto mobil, WebP)
│       ├── galeri/                (maks 15 thumbnail + versi besar)
│       └── klien/                 (logo klien, SVG/WebP)
└── PANDUAN-PROYEK.md
```

---

## 5. Spesifikasi desain

### 5.1 Palet warna (ambil dari logo)
Definisikan sebagai CSS variable di `:root`.

| Token | Nilai | Pemakaian |
|---|---|---|
| `--bg` | `#0E1016` | Latar gelap (header, hero, kontak) |
| `--surface` | `#171C28` | Kartu pada latar gelap |
| `--surface-2` | `#1A1F2C` | Panel foto hero |
| `--line-dark` | `#2B3140` | Garis/border pada latar gelap |
| `--footer` | `#090B10` | Footer |
| `--light` | `#F3F5F8` | Latar section terang |
| `--white` | `#FFFFFF` | Section terang & kartu |
| `--line` | `#E3E7EE` | Border pada latar terang |
| `--text` | `#12151C` | Teks utama pada latar terang |
| `--muted` | `#5A6275` | Teks sekunder pada latar terang |
| `--muted-dark` | `#A8AFBD` | Teks sekunder pada latar gelap |
| `--red` | `#D91A17` | Tombol utama (teks putih) |
| `--red-text-dark` | `#FF5A54` | Aksen merah di atas latar gelap |
| `--red-text-light` | `#C4120F` | Aksen merah di atas latar terang |

Semua pasangan teks/latar harus lolos kontras **minimal 4,5:1** (teks besar 3:1).

### 5.2 Tipografi
- **Judul**: Barlow Condensed, bobot 700/800, huruf kapital.
- **Isi**: Inter, bobot 400/500/600/700.
- Font di-*host* sendiri, format `woff2`, subset Latin, `font-display: swap`. Preload font yang dipakai di atas layar.
- Anggaran font total **maksimal 100 KB**.
- Fallback: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.

| Elemen | PC | HP |
|---|---|---|
| H1 (hero) | `clamp(44px, 5.4vw, 76px)` | 44-52 px |
| H2 (judul section) | 44 px | 34 px |
| H3 (nama mobil / kartu) | 22-30 px | 18-26 px |
| Isi | 16-17 px | 15-16 px |
| Teks kecil | min. 12 px | min. 12 px |

### 5.3 Komponen
- **Tombol utama**: latar `--red`, teks putih, tinggi minimal **46-52 px**, radius 10 px, ikon WhatsApp di kiri.
- **Tombol sekunder**: transparan, border 1,5 px `#4A5266`, teks putih.
- **Kartu mobil**: latar putih, border `--line`, radius 14 px, area foto di atas, lalu nama, harga mulai dari, tombol booking.
- **Kartu layanan**: latar `--light`, radius 16 px, ikon dalam kotak merah.
- **Kartu kontak**: latar `--surface`, border `--line-dark`, ikon dalam lingkaran, seluruh kartu bisa diklik.
- **Ikon**: SVG inline (stroke 1,8 px), tanpa icon font, tanpa emoji.
- Area sentuh di HP minimal **44 x 44 px**.

---

## 6. Spesifikasi per bagian halaman

Urutan dari atas ke bawah pada `index.html`:

### 6.1 Header
- Logo (tinggi 64 px PC / 48 px HP) yang menaut ke `#beranda`.
- Menu: Layanan, Armada, Galeri, Klien, Kontak.
- Tombol "Booking via WhatsApp" (ke Admin 1) di kanan.
- HP: menu berubah menjadi tombol hamburger 44 x 44 px.

### 6.2 Hero (`#beranda`)
- Eyebrow: `Car Rental Solution · [Kota]`
- **H1** (hanya satu di seluruh halaman): `Rental Mobil [Kota]`
- Sub: `Lepas Kunci atau Dengan Driver Profesional`
- Paragraf singkat + dua tombol: **Lihat Armada** dan **Chat Admin**.
- Panel foto hero (rasio 4:3) dengan label harga "Mulai dari Rp xxx.000 / hari".
- Garis merah 4 px di dasar hero.
- Foto hero adalah elemen LCP: **jangan** di-lazy-load, beri `fetchpriority="high"`.

### 6.3 Layanan (`#layanan`)
Dua kartu:
1. **Lepas Kunci**: mobil dalam kondisi siap jalan dan terjamin kebersihan. Kartu ini memuat catatan kecil `*Syarat dan Ketentuan Berlaku` (tanpa tautan).
2. **Dengan Driver Profesional**: driver berpengalaman, rapi, dan selalu mengutamakan safety driving.

Masing-masing berisi ikon, judul (H3), deskripsi singkat, 3 poin, dan tautan "Pesan lewat WhatsApp".

### 6.4 Armada (`#armada`)
- 10 kartu mobil dalam grid: `repeat(auto-fit, minmax(210px, 1fr))` (PC 5 kolom, tablet 2-3, HP 1-2 kolom).
- Isi tiap kartu: foto, **nama mobil (H3)**, harga format ringkas (**Mulai 350K / hari**), catatan **Spesial Price untuk sewa mingguan & bulanan**, tombol **Booking via WhatsApp**. Jangan tampilkan kolom tipe atau jumlah kursi.
- Tombol booking berupa **tautan `<a>` biasa** ke `wa.me` (tidak bergantung JavaScript). Lihat format di bagian 7.

### 6.5 Keunggulan
Empat poin ringkas dengan ikon: Free Pengantaran Unit (bandara, hotel, kantor, rumah area sekitar kota), Driver Profesional, Harga Jelas, Booking Cepat. **Tidak boleh memuat klaim angka atau statistik yang tidak terbukti** (contoh "1000+ pelanggan").

### 6.6 Galeri (`#galeri`)
- **15 gambar**, grid persegi 1:1: 5 kolom di PC, 3 kolom di HP dan tablet.
- Thumbnail dimuat `loading="lazy"`. Gambar besar dimuat **hanya saat diklik** (lightbox).
- Tanpa JavaScript, klik gambar membuka file gambar besar (peningkatan bertahap).
- Lightbox memakai elemen `<dialog>`, bisa ditutup dengan tombol Esc dan tombol Tutup, fokus keyboard terkelola.

### 6.7 Dipercaya Perusahaan dan Individu (`#klien`)
- Logo klien ditampilkan **statis** dalam beberapa baris, rata tengah, tanpa animasi. Saat ini 24 logo perusahaan/instansi.
- 6 logo per baris di PC, 3 logo per baris di HP.
- Pelanggan **perorangan** juga disebutkan di deskripsi bagian ini.
- Logo dalam format SVG/WebP kecil, tampil seragam (abu-abu atau warna asli, pilih satu gaya).
- Tiap logo wajib punya `alt` berisi nama perusahaan.
- Karena tidak ada animasi, aturan `prefers-reduced-motion` hanya berlaku untuk transisi hover.

### 6.8 Lokasi dan Hubungi Kami (`#kontak`)
- Buat layout dua kolom pada desktop: kartu informasi di kiri dan panel peta di kanan; susun vertikal di HP.
- Judul section: **Temukan Kami**.
- Kartu informasi menampilkan:
  - **Alamat Garasi:** Jalan Mangga 3 (ujung), Tanjung Redeb, Berau, Kaltim, Indonesia.
  - **Jam Operasional:** 24 jam.
  - **Hubungi Kami:** Riky — 082326099364 dan Nursita — 082153214949. Masing-masing nomor menjadi tautan WhatsApp (`https://wa.me/6282326099364` dan `https://wa.me/6282153214949`).
  - **Sosial Media:** Instagram `@kahfi_autorent` dan Facebook `Kahfi Autorent Berau`; tautkan ke profil resmi masing-masing.
- Panel peta menampilkan lokasi garasi. Tombol **Buka di Google Maps** mengarah ke https://maps.app.goo.gl/pkURJCHiTp6HC5M69?g_st=ac.
- Jika peta menggunakan embed, gunakan URL embed resmi yang sudah diverifikasi dan muat secara lazy agar tidak memperlambat halaman.

### 6.9 Footer
Logo, deskripsi singkat (`Rental mobil lepas kunci dan dengan driver profesional di [Kota]` + alamat), hak cipta `© 2017 CV. Kahfi Autorent`. **Tidak ada tautan ke syarat dan ketentuan.**

### 6.10 Elemen tambahan
- **Tombol WhatsApp mengambang** (pojok kanan bawah, ke Admin 1), ukuran 56 px, tidak menutupi konten penting di HP.
- Bagian **Kata Pelanggan**: 6 ulasan Google **apa adanya** (verbatim), rating **5,0 dari 67 ulasan**, ditutup tombol menuju halaman ulasan Google. Sengaja **tanpa** skema `Review`/`AggregateRating` karena Google melarang bisnis menandai ulasan tentang dirinya sendiri.
- Bagian **FAQ**: 6 pertanyaan dalam akordeon `<details>` (tanpa JavaScript), memakai skema `FAQPage`. **Tidak ada** pertanyaan atau jawaban seputar syarat dan ketentuan.

---

## 7. Booking otomatis ke WhatsApp

### 7.1 Format tautan
```
https://wa.me/<NOMOR>?text=<PESAN_ENCODE>
```
- `<NOMOR>`: format internasional tanpa `+`, tanpa spasi, tanpa `0` di depan. Contoh: `6281234567890`.
- `<PESAN_ENCODE>`: teks yang sudah di-*URL-encode* (spasi menjadi `%20`, baris baru menjadi `%0A`).

### 7.2 Template pesan per mobil
Teks asli (sebelum di-encode):
```
Halo CV. Kahfi Autorent, saya ingin booking Toyota Avanza.
Tanggal sewa:
Durasi:
Layanan (lepas kunci / dengan driver):
```

Hasil tautan di HTML:
```html
<a class="btn btn--red"
   href="https://wa.me/6281234567890?text=Halo%20V.%20Kahfi%20Autorent%2C%20saya%20ingin%20booking%20Toyota%20Avanza.%0ATanggal%20sewa%3A%0ADurasi%3A%0ALayanan%20(lepas%20kunci%20%2F%20dengan%20driver)%3A"
   target="_blank" rel="noopener">
  Booking via WhatsApp
</a>
```

Alasan pesan menanyakan tanggal, durasi, dan layanan: karena syarat dan ketentuan tidak ditampilkan, admin akan menyampaikan persyaratan lewat percakapan WhatsApp.

### 7.3 Aturan
- Tombol booking mobil selalu mengarah ke **Admin 1** (kecuali nanti pemilik meminta rotasi admin, lihat bagian 14).
- Tampilkan kontak WhatsApp Riky dan Nursita secara terpisah dengan nama dan nomor yang benar.
- Semua tautan WhatsApp wajib dites di HP sungguhan.

---

## 8. Kecepatan (Performance)

### 8.1 Target
| Metrik | Target |
|---|---|
| Lighthouse Performance (mobile) | **95+** |
| Lighthouse SEO | **100** |
| Lighthouse Accessibility | **95+** |
| Lighthouse Best Practices | **95+** |
| LCP | < 2,5 detik |
| CLS | < 0,1 |
| INP | < 200 ms |
| Total ukuran halaman | **< 1 MB** (idealnya < 800 KB) |
| Jumlah request | < 40 |

### 8.2 Anggaran ukuran file
| Aset | Batas |
|---|---|
| `index.html` | < 40 KB (sebelum kompresi) |
| `style.css` | < 20 KB (di-minify) |
| `app.js` | < 5 KB (di-minify) |
| Font total | < 100 KB |
| Foto hero | ≤ 120 KB (1200 px), ≤ 60 KB (800 px) |
| Foto mobil (800 x 533) | ≤ 60 KB per foto |
| Thumbnail galeri (600 x 450) | ≤ 40 KB |
| Gambar besar galeri (1400 x 1050) | ≤ 150 KB (dimuat saat klik saja) |
| Logo klien | ≤ 10 KB per logo |

### 8.3 Aturan gambar
- Format **WebP** (AVIF boleh jika didukung penuh, dengan cadangan WebP).
- Semua `<img>` wajib punya atribut `width`, `height`, dan `alt` (mencegah layout bergeser).
- `loading="lazy"` untuk semua gambar **kecuali** hero.
- Hero memakai `srcset`/`sizes` (800 px dan 1200 px) dan `<link rel="preload" as="image">`.
- Tidak ada gambar yang disematkan sebagai base64 di HTML/CSS (kecuali ikon SVG kecil).

### 8.4 Aturan CSS dan JS
- CSS **mobile-first**; CSS penting di atas layar boleh di-*inline* di `<head>` bila hasil pengujian menunjukkan lebih cepat.
- JS dimuat dengan `defer`. Isi `app.js` hanya: buka/tutup menu HP, lightbox galeri, tombol WA mengambang bila perlu.
- Tidak ada library, tidak ada polyfill yang tidak diperlukan.
- Hindari animasi berat; animasi hanya memakai `transform` dan `opacity`, dan menghormati `prefers-reduced-motion`.

### 8.5 Server (`.htaccess`, untuk cPanel/Apache)
```apacheconf
# Paksa HTTPS dan tanpa www (sesuaikan domain)
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Kompresi
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/json
</IfModule>

# Cache aset statis
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png  "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/html "access plus 0 seconds"
</IfModule>

# Keamanan dasar
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>

ErrorDocument 404 /404.html
```
Catatan: jika file diganti dengan nama sama, ubah nama file (misal `style.v2.css`) atau tambahkan `?v=2` agar cache pengunjung diperbarui.

---

## 9. SEO

### 9.1 Kata kunci utama
Ganti `[Kota]` dengan kota asli.
- `rental mobil [Kota]`
- `sewa mobil [Kota]`
- `sewa mobil lepas kunci [Kota]`
- `sewa mobil dengan driver [Kota]`
- `rental mobil [Kota] murah` (gunakan hanya bila memang sesuai harga)
- Nama brand: `CV. Kahfi Autorent`

Tuliskan kata kunci secara **alami**; jangan diulang berlebihan (*keyword stuffing*).

### 9.2 Tag di `<head>`
```html
<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rental Mobil [Kota] - Lepas Kunci & Dengan Driver | CV. Kahfi Autorent</title>
  <meta name="description" content="Sewa mobil lepas kunci atau dengan driver profesional di [Kota]. Pilih 10 armada, lihat harga, booking cepat via WhatsApp.">
  <link rel="canonical" href="https://DOMAIN-ANDA/">
  <meta name="theme-color" content="#0E1016">

  <!-- Open Graph / preview WhatsApp & Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="id_ID">
  <meta property="og:site_name" content="CV. Kahfi Autorent">
  <meta property="og:title" content="Rental Mobil [Kota] - CV. Kahfi Autorent">
  <meta property="og:description" content="Lepas kunci atau dengan driver profesional. Booking cepat via WhatsApp.">
  <meta property="og:url" content="https://DOMAIN-ANDA/">
  <meta property="og:image" content="https://DOMAIN-ANDA/assets/img/og-image.jpg">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="icon" href="/favicon.ico">
</head>
```
Aturan: *title* maksimal ±60 karakter, *description* maksimal ±155 karakter, masing-masing unik dan memuat kata kunci utama.

### 9.3 Struktur heading
- **Satu** `<h1>` saja.
- Setiap bagian memakai `<h2>`; nama mobil dan judul kartu memakai `<h3>`.
- Tidak melompati level heading.
- Gunakan elemen semantik: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.

### 9.4 Data terstruktur (JSON-LD)
Letakkan di `index.html` dalam `<script type="application/ld+json">`. Isi dengan data asli; **jangan** mencantumkan rating atau ulasan jika tidak benar-benar ada.

```json
{
  "@context": "https://schema.org",
  "@type": "AutoRental",
  "name": "CV. Kahfi Autorent",
  "url": "https://DOMAIN-ANDA/",
  "image": "https://DOMAIN-ANDA/assets/img/og-image.jpg",
  "logo": "https://DOMAIN-ANDA/assets/img/logo.png",
  "telephone": "+6281234567890",
  "priceRange": "Rp xxx.000 - Rp xxx.000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[Alamat]",
    "addressLocality": "[Kota]",
    "addressRegion": "[Provinsi]",
    "addressCountry": "ID"
  },
  "openingHours": "Mo-Su 00:00-23:59",
  "sameAs": [
    "https://www.instagram.com/USERNAME",
    "https://www.facebook.com/HALAMAN"
  ]
}
```
Tambahkan juga skema `Product` + `Offer` untuk tiap mobil (nama, gambar, harga IDR, ketersediaan) bila harga sudah final. Validasi di **Rich Results Test** dan **Schema Markup Validator** sebelum rilis.

### 9.5 Optimasi gambar untuk SEO
- Nama file deskriptif: `sewa-toyota-avanza-[kota].webp` (bukan `IMG_1234.webp`).
- `alt` deskriptif: `Sewa Toyota Avanza lepas kunci di [Kota]`.
- Galeri: `alt` menjelaskan isi foto, bukan sekadar "foto 1".

### 9.6 Konten pendukung (FAQ, opsional)
Tambahkan 5-6 pertanyaan yang sering ditanyakan calon penyewa untuk memperkaya konten, contoh:
- Apa bedanya sewa lepas kunci dan include driver?
- Bagaimana cara booking mobil?
- Apakah bisa sewa untuk perusahaan / acara?
- Area mana saja yang dilayani?

**Larangan**: FAQ **tidak boleh** membahas syarat dan ketentuan. Jawaban untuk pertanyaan tentang persyaratan diarahkan ke "hubungi admin via WhatsApp".

### 9.7 File pendukung
`robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://DOMAIN-ANDA/sitemap.xml
```

`sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://DOMAIN-ANDA/</loc>
    <lastmod>2026-11-30</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

### 9.8 SEO off-page dan lokal (dikerjakan setelah situs tayang)
1. Daftarkan domain di **Google Search Console**, kirim `sitemap.xml`, lalu minta pengindeksan halaman utama.
2. Buat/rapikan **Google Business Profile**: kategori "Rental mobil", foto asli, jam buka, tautan ke website, dan tombol WhatsApp.
3. Samakan **NAP** (Nama, Alamat, Telepon) di website, Google Business Profile, Instagram, dan Facebook. Harus persis sama.
4. Cantumkan link website di bio Instagram dan halaman Facebook.
5. Minta pelanggan menulis ulasan di Google (jangan membuat ulasan palsu).
6. Daftarkan di direktori lokal yang kredibel.

---

## 10. Aturan khusus: syarat dan ketentuan

- Syarat dan ketentuan **tidak ditampilkan** di website dalam bentuk apa pun: tidak ada halaman, section, pop-up, tautan di footer, atau tooltip. **Pengecualian yang disetujui pemilik (2026-12-02):** kartu Lepas Kunci boleh memuat catatan teks kecil `*Syarat dan Ketentuan Berlaku` tanpa tautan.
- Teks WhatsApp otomatis menanyakan **tanggal sewa, durasi, dan layanan** agar admin langsung bisa menyampaikan persyaratan lewat chat.
- FAQ dan deskripsi layanan tidak memuat poin yang berfungsi sebagai syarat dan ketentuan.
- Catatan saran (bukan kewajiban): pertimbangkan menambahkan satu kalimat netral seperti "Persyaratan lengkap kami sampaikan melalui WhatsApp" agar calon penyewa tidak merasa ada yang disembunyikan. **Hanya ditambahkan jika pemilik menyetujui.**

---

## 11. Responsive

Pendekatan **mobile-first**. Uji pada lebar berikut: **360, 390, 768, 1024, 1280, 1440 px**.

| Lebar | Perilaku |
|---|---|
| < 600 px (HP) | Menu hamburger, tombol hero tersusun vertikal dan penuh lebar, grid mobil 1-2 kolom, galeri 3 kolom, 4 logo klien terlihat per baris, kartu kontak tersusun vertikal |
| 600-1023 px (tablet) | Grid mobil 2-3 kolom, layanan 1-2 kolom |
| ≥ 1024 px (PC) | Menu penuh, hero dua kolom, grid mobil 4-5 kolom |
| Maks. lebar konten | 1280 px, di tengah, padding samping 32 px (20 px di HP) |

Aturan tambahan:
- Tidak boleh ada **scroll horizontal** pada lebar berapa pun.
- Teks tidak boleh terpotong; tombol tidak boleh keluar dari kartu.
- Grid memakai `auto-fit` + `minmax()` agar menyesuaikan sendiri.

---

## 12. Aksesibilitas

- Teks dan latar memenuhi kontras (lihat 5.1).
- Semua tombol dan tautan memakai elemen asli `<a>` / `<button>`, bukan `<div>` yang diberi klik.
- Tombol berisi ikon saja wajib punya `aria-label`.
- Ikon dekoratif diberi `aria-hidden="true"`.
- Navigasi dengan keyboard berfungsi dan indikator fokus terlihat jelas (`:focus-visible`).
- Lightbox: fokus pindah ke dialog saat dibuka, kembali ke gambar saat ditutup.
- `lang="id"` pada `<html>`.
- Hormati `prefers-reduced-motion`.

---

## 13. Tahapan kerja

| Tahap | Pekerjaan | Hasil | Peran pemilik |
|---|---|---|---|
| 0 | Desain kasar PC dan HP | Kanvas desain | **Review** tampilan, beri catatan |
| 1 | Pengumpulan bahan (bagian 3) | Data dan foto lengkap | **Kirim** bahan |
| 2 | Revisi desain sampai disetujui | Desain final | **Setujui** desain |
| 3 | Build HTML + CSS + JS | Folder situs lokal | Review visual di PC dan HP |
| 4 | Optimasi gambar, font, schema, `.htaccess` | Situs siap rilis | - |
| 5 | Pengujian (checklist bagian 15) | Laporan pengujian | Cek tombol WA di HP sendiri |
| 6 | Deploy ke hosting dan pasang HTTPS | Situs tayang | Beri akses hosting/domain |
| 7 | Search Console, Google Business Profile, tracking | Situs terindeks | Verifikasi akun |
| 8 | Pengembangan lanjutan (bagian 14) | Fitur tambahan | Tentukan prioritas |

**Aturan kerja:**
- Desain disetujui dulu, baru build. Jangan membangun sebelum tahap 2 selesai.
- Setiap selesai satu tahap, beri ringkasan singkat: apa yang jadi, apa yang perlu diputuskan pemilik.
- Perubahan di luar panduan ini harus dikonfirmasi pemilik.

---

## 14. Yang bisa dikembangkan (roadmap)

Urutan berdasarkan dampak. Kerjakan **setelah** versi dasar tayang dan stabil.

### Prioritas tinggi (SEO dan konversi)
1. **Halaman khusus per mobil**, contoh `/sewa-avanza-[kota]/`. Cara paling efektif untuk menjaring pencarian spesifik.
2. **Halaman per layanan dan area**: sewa mobil bandara, wisata, wedding, dengan driver, dsb.
3. **Blog / artikel**: tips sewa mobil, rekomendasi rute wisata, perbandingan tipe mobil.
4. **Pelacakan klik WhatsApp** (GA4 dengan event) agar tahu mobil dan bagian halaman yang paling menghasilkan pesanan.
5. **Testimoni asli** dan tautan ke ulasan Google Business Profile.

### Meningkatkan konversi
6. **Filter dan urutan armada** (tipe, kapasitas, harga) dengan JS ringan.
7. **Form booking mini** (tanggal, durasi, dengan/tanpa driver) yang otomatis masuk ke pesan WhatsApp.
8. **Kalkulator estimasi harga** berdasarkan durasi.
9. **Rotasi Admin 1 dan Admin 2** agar beban chat terbagi.
10. **Label ketersediaan** ("Tersedia" / "Sedang disewa") yang diubah lewat satu file data.
11. **Banner promo musiman** (libur sekolah, lebaran, akhir tahun).

### Operasional dan skala
12. **Data mobil dari file JSON atau Google Sheets** agar harga dan stok bisa diubah tanpa menyentuh kode.
13. **Versi bahasa Inggris** jika menyasar wisatawan.
14. **Paket khusus**: bulanan, corporate, wisata, antar-jemput bandara.
15. **Meta Pixel** untuk iklan Facebook/Instagram.
16. **Peta lokasi** (tautan ke Google Maps, atau iframe yang dimuat saat diperlukan agar tidak memperlambat halaman).
17. **PWA ringan** (bisa dipasang di layar utama HP).

---

## 15. Checklist pengujian sebelum rilis

### Fungsi
- [ ] Ke-10 kartu mobil tampil dengan nama dan harga mulai yang benar
- [ ] Tombol Booking tiap mobil membuka WhatsApp dengan **nama mobil yang tepat** (tes di HP sungguhan)
- [ ] Tautan WhatsApp Riky dan Nursita membuka nomor yang benar
- [ ] Tautan Instagram dan Facebook benar
- [ ] Galeri tidak lebih dari **15** gambar; lightbox bisa dibuka dan ditutup
- [ ] Menu HP bisa dibuka dan ditutup; semua anchor menuju bagian yang benar
- [ ] Tidak ada teks atau tautan syarat dan ketentuan di mana pun

### Tampilan
- [ ] Tampilan rapi di 360, 390, 768, 1024, 1280, 1440 px
- [ ] Tidak ada scroll horizontal
- [ ] Tidak ada placeholder yang tersisa (`[Kota]`, `Rp xxx.000`, `62XXXXXXXXXX`, `@username_anda`)
- [ ] Logo tampil tajam di latar gelap

### Kecepatan
- [ ] Lighthouse mobile: Performance 95+, Accessibility 95+, Best Practices 95+, SEO 100
- [ ] LCP < 2,5 s, CLS < 0,1
- [ ] Total halaman < 1 MB; semua gambar WebP dan memiliki `width`/`height`
- [ ] Kompresi dan cache aktif (cek header di PageSpeed/GTmetrix)

### SEO
- [ ] Satu H1; hierarki heading rapi
- [ ] `title` dan `meta description` unik dan sesuai panjang
- [ ] Canonical, Open Graph, favicon terpasang
- [ ] JSON-LD valid di Rich Results Test
- [ ] `robots.txt` dan `sitemap.xml` bisa diakses dan benar
- [ ] Semua `alt` gambar terisi deskriptif
- [ ] HTTPS aktif, versi `http://` dan `www` diarahkan ke satu versi utama
- [ ] Preview tautan di WhatsApp/Facebook menampilkan judul dan gambar yang benar

---

## 16. Aturan untuk AI yang mengerjakan

1. Baca seluruh panduan ini dulu. Jika ada yang ambigu, **ajukan satu pertanyaan singkat** sebelum membangun, bukan menebak.
2. Pemilik tidak membaca kode: laporkan hasil dalam bahasa Indonesia sederhana dan **tunjukkan hasil visual** (tangkapan layar atau pratinjau) untuk di-review.
3. Jangan menambah framework, library, atau layanan pihak ketiga tanpa persetujuan pemilik.
4. Jangan mengarang data (harga, nomor, klien, testimoni, statistik, alamat). Pakai placeholder yang jelas dan daftar apa yang masih kosong.
5. Kode bersih dan sederhana: satu CSS, satu JS, CSS variable untuk warna, komentar singkat berbahasa Indonesia di bagian penting.
6. Jangan menggunakan `!important` kecuali terpaksa; jangan membuat selector yang terlalu dalam.
7. Setiap perubahan harus mempertahankan target kecepatan di bagian 8. Jika sebuah fitur menurunkan skor, sampaikan dan tawarkan alternatif.
8. Setelah selesai, serahkan **folder siap unggah** beserta langkah deploy singkat, dan perbarui dokumen ini bila ada keputusan baru.

---

## 17. Catatan keputusan dan riwayat

| Tanggal | Keputusan / perubahan |
|---|---|
| 2026-11-30 | Rencana awal disusun; rancangan desain kasar PC dan HP dibuat dengan warna dari logo (merah, abu-abu, hitam). Daftar mobil pada desain hanyalah contoh. |
| 2026-11-30 | **Foto armada final 1:1** (bukan 3:2). Kartu mobil memakai area foto persegi tanpa crop; latar foto putih murni sehingga menyatu dengan kartu putih. |
| 2026-11-30 | **Hero memakai poster `Hero.jpg`** sebagai panel 560×560 (PC) / 350×350 (HP), bukan foto mobil tunggal. Poster tidak dipotong. |
| 2026-11-30 | **Logo partner tampil warna asli**, diseragamkan ke chip 320×200 dengan tinggi optis sama. Logo bertile (PUPR, Tracon, Berau Coal) dipertahankan sebagai tile. |
| 2026-11-30 | **Seksi klien: 2 baris berjalan otomatis** — baris 1 ke kanan, baris 2 ke kiri, 24 detik per putaran, berhenti saat `prefers-reduced-motion`. 6 logo per baris di PC, 4 di HP. |
| 2026-11-30 | **Galeri memakai 15 foto** termasuk foto bengkel `galeri (1)` (Autocare 88). Batas maksimal 15 tetap dipenuhi. |
| 2026-11-30 | Artboard FigCraft `Desain CV. Kahfi Autorent.figcraft` dibuat: *Beranda PC - 1440* dan *Beranda HP - 390*. Aset turunan di `_review/design-assets/`. |
| 2026-12-04 | Pelacak **Histats** (ID 5067494) dipasang di 10 halaman, tepat sebelum </body>, mode tak terlihat (tanpa badge). Performa tetap 96, SEO 100; Best Practices turun 100 → 61 karena cookie pihak ketiga dari Histats/dtscout. Perlu catatan privasi bila dipublikasikan. |
| 2026-12-03 | Empat halaman berbasis area & kebutuhan ditambahkan: **/rental-mobil-tanjung-redeb/**, **/sewa-mobil-bandara-berau/**, **/sewa-mobil-untuk-proyek-berau/**, **/sewa-mobil-bulanan-berau/**. Beranda memakai hub tautan 3 kolom (Layanan · Area & kebutuhan · Pilihan unit). Jumlah unit diperbarui menjadi **25 unit**. Sitemap jadi 10 URL. |
| 2026-12-03 | Halaman **/sewa-avanza-berau/** ditambahkan (Avanza facelift 350K & New Avanza 400K), menyusul halaman Hiace dan Innova. Sitemap jadi 6 URL, tautan di beranda bertambah. |
| 2026-12-03 | Empat halaman pendukung ditambahkan: **/sewa-mobil-lepas-kunci-berau/**, **/sewa-mobil-dengan-driver-berau/**, **/sewa-hiace-berau/**, **/sewa-innova-berau/**. Masing-masing punya judul & deskripsi unik, `Service` + `BreadcrumbList` + `FAQPage`, tabel harga, dan tautan balik ke beranda. Beranda menaut keempatnya lewat baris "Selengkapnya". Sitemap jadi 5 URL. |
| 2026-12-02 | Judul halaman disamakan dengan Google Business Profile: *Rental Mobil Berau - CV. Kahfi Autorent* (39 karakter), dipakai di 	itle, og:title, dan 	witter:title. |
| 2026-12-02 | Optimasi performa: varian gambar responsif (mobil 400w, galeri 320w) lewat `srcset`, hero dikompres ulang (1080w 61 KB, 800w 45 KB), kontras label footer diperbaiki (#8a92a3). Lighthouse mobile: **Performance 96 · Accessibility 100 · Best Practices 100 · SEO 100**, FCP 1,2 s · LCP 2,5 s · TBT 140 ms · CLS 0 · total 421 KiB. |
| 2026-12-02 | Domain final dipasang: **https://kahfiautorent.web.id** di canonical, `og:url`, `og:image`, JSON-LD, `sitemap.xml`, dan `robots.txt`. Audit naik ke 36 pemeriksaan, semua lulus. Catatan deploy: aktifkan SSL lebih dulu, baru unggah `.htaccess` yang memaksa HTTPS. |
| 2026-12-02 | Alamat diselaraskan dengan Google Business Profile: *Jalan Mangga 3 (ujung), Karang Ambun, Kec. Tj. Redeb, Kabupaten Berau, Kalimantan Timur 77315* — di kartu kontak, keterangan peta, footer, `PostalAddress` (+`postalCode`), dan profil Google ditambahkan ke `sameAs`. |
| 2026-12-02 | Bagian **Kata Pelanggan** ditambahkan: 6 ulasan Google verbatim (Anta Fadel Muhammad, Dicky Rendra, Hermawan Mawan, Mikhael Sopians, Fitsal Sayid Rachman, Salimnur Permadi), rating 5,0 dari 67 ulasan, tautan ke halaman ulasan Google. Ditempatkan antara klien dan FAQ. |
| 2026-12-02 | Bagian FAQ ditambahkan: 6 pertanyaan (lepas kunci vs driver, cara booking, sewa mingguan/bulanan, pengantaran unit, area layanan, sewa perusahaan/instansi/keluarga) dengan skema `FAQPage`, menu FAQ, tanpa topik syarat & ketentuan. |
| 2026-12-02 | Triton dan Hilux jadi **1.700K**. SEO teknis: `robots.txt`, `sitemap.xml`, `404.html`, `.htaccess` (HTTPS, kompresi, cache, header keamanan); JSON-LD dilengkapi `geo`, `areaServed`, `hasMap`, `openingHoursSpecification`, `currenciesAccepted`; title dipendekkan ke 58 karakter; description diperbarui (12 armada, 350K). Audit 30 pemeriksaan lulus. |
| 2026-12-02 | Setiap kartu mobil menampilkan catatan *Spesial Price untuk sewa mingguan & bulanan*. |
| 2026-12-02 | Revisi customer: Zenix diganti unit 2026, tambah Xpander 500K dan Hiace 2.200K (12 armada, grid 4 kolom); harga ditulis format K; deskripsi Lepas Kunci dan Driver diperbarui; keunggulan pertama jadi Free Pengantaran Unit (bandara, hotel, kantor, rumah); klien diperluas ke perusahaan dan individu dengan 24 logo (termasuk BNI, BTN, Sinarmas, Kaltimtara, PLN, Jasa Raharja, Kimia Farma, Pegadaian, Pama, Sucifindo, BPN, Kejaksaan, Dinas Perikanan); catatan *Syarat dan Ketentuan Berlaku pada kartu Lepas Kunci; hak cipta jadi 2017. |
| 2026-12-01 | Implementasi situs: galeri jadi grid persegi 5 kolom (PC), logo klien statis rata tengah tanpa animasi, logo Bank Kaltimtara dihapus. |
| 2026-11-30 | Revisi pemilik: judul layanan jadi *Layanan yang Kami Tawarkan* (isi kartu di tengah); istilah *Include Driver* diganti *Dengan Driver Profesional*; *10 mobil siap jalan* jadi *Armada siap jalan*; keunggulan pertama jadi *Free Pengantaran Area Sekitar Kota*; galeri jadi *Galeri Armada Kami*; klien jadi *Dipercaya Perusahaan*; kontak jadi *Temukan Kami* dengan blok Hubungi & Ikuti Kami (2 WhatsApp + Instagram + Facebook, bertaut); brand ditulis **CV. Kahfi Autorent**. |
| 2026-11-30 | Catatan terbuka: logo brand masih raster (`Logo.jpg`), perlu SVG/PNG transparan; logo Polres Berau hasil retouch manual, sebaiknya diganti versi resmi. |

*(Tambahkan baris baru setiap ada keputusan: warna, susunan, fitur, domain, hosting, dan sebagainya.)*
