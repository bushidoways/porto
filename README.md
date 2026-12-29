<!--
   _-=Created WithOut Love=- _                   
| \ | ___ ._ _  ___  ___
|   |<_> || ' |/ . |<_-<
|_\_|<___||_|_|\_. |/__/
               <___'    
-->

<div align="center">

# nang.dev — Personal Portfolio & Digital Garden

**Portofolio Web Pribadi Berbasis Vanilla Web Artisan: Desain Editorial 'Sore & Malem', Simulasi Terminal Interaktif, Partikel Kanvas Fisika, Widget Edukasi, dan Analisis Data Nyata**

[![Live Demo](https://img.shields.io/badge/Live_Site-ananglesmana.my.id-0A85EA?style=flat-square&logo=google-chrome&logoColor=white)](https://ananglesmana.my.id)
[![Architecture](https://img.shields.io/badge/Architecture-Vanilla_Web_(No_Framework)-E34F26?style=flat-square&logo=html5&logoColor=white)](index.html)
[![Styling](https://img.shields.io/badge/Styling-Modern_CSS3_Tokens-1572B6?style=flat-square&logo=css3&logoColor=white)](index.html)
[![Scripting](https://img.shields.io/badge/Scripting-Vanilla_JS_(ES6+)-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](index.html)
[![Test Suite](https://img.shields.io/badge/Testing-Playwright_Cross--Browser-2EAD33?style=flat-square&logo=playwright&logoColor=white)](tools/test_journal_themes.py)
[![Build Free](https://img.shields.io/badge/Build_Step-Zero_NPM_Dependencies-brightgreen?style=flat-square)](#8-panduan-menjalankan-lokal-quick-start)
[![Kode](https://img.shields.io/badge/Kode-MIT-blue.svg?style=flat-square)](LICENSE)
[![Konten](https://img.shields.io/badge/Konten-Hak_Cipta-a8431f.svg?style=flat-square)](LICENSE-KONTEN.md)

<br />

<p align="center">
  <i>"Dari meja admin ke terminal. Studi kasus sales reporting, kode, dan catatan tengah malam."</i><br />
  Ruang pamer digital yang dibangun dari nol tanpa <i>bloatware</i>, menonjolkan esensi web murni, performa 60 FPS, serta kejujuran dalam analisis data.
</p>

[🌐 Kunjungi Website](https://ananglesmana.my.id) &nbsp;•&nbsp; [📊 Studi Kasus Utama](https://github.com/bushidoways/sales-reporting-2024-nang) &nbsp;•&nbsp; [📓 Baca Jurnal](https://ananglesmana.my.id#journal) &nbsp;•&nbsp; [🛠️ Buka Tools](#36-suite-alat-bantu-web-interaktif-tools)

</div>

---

## Daftar Isi

- [1. Filosofi & Konsep: Dari Meja Admin ke Terminal](#1-filosofi--konsep-dari-meja-admin-ke-terminal)
- [2. Arsitektur Teknis & Alur Sistem](#2-arsitektur-teknis--alur-sistem)
- [3. Fitur Utama Berdasarkan Modul](#3-fitur-utama-berdasarkan-modul)
  - [3.1. Mesin Tema Ganda ("Sore & Malem") & Gambar Kota](#31-mesin-tema-ganda-sore--malem--gambar-kota)
  - [3.2. Kanvas Partikel Interaktif & Fisika Kursor Magnetik](#32-kanvas-partikel-interaktif--fisika-kursor-magnetik)
  - [3.3. Terminal Interaktif Autentik (`whoami`)](#33-terminal-interaktif-autentik-whoami)
  - [3.4. Widget Edukasi & Refleksi Mandiri](#34-widget-edukasi--refleksi-mandiri)
  - [3.5. Mesin Dwi-Bahasa (ID / EN) Tanpa Reload](#35-mesin-dwi-bahasa-id--en-tanpa-reload)
  - [3.6. Suite Alat Bantu Web Interaktif (Tools)](#36-suite-alat-bantu-web-interaktif-tools)
  - [3.7. Easter Eggs & Mikro-Interaksi](#37-easter-eggs--mikro-interaksi)
- [4. Etalase Portofolio & Bukti Kerja](#4-etalase-portofolio--bukti-kerja)
  - [4.1. Studi Kasus Utama: Sales Reporting 2024](#41-studi-kasus-utama-sales-reporting-2024)
  - [4.2. Katalog Proyek Pendukung](#42-katalog-proyek-pendukung)
- [5. Direktori Esai & Jurnal Digital](#5-direktori-esai--jurnal-digital)
- [6. Spesifikasi Tipografi & Desain Token](#6-spesifikasi-tipografi--desain-token)
- [7. Struktur Repositori](#7-struktur-repositori)
- [8. Panduan Menjalankan Lokal (Quick Start)](#8-panduan-menjalankan-lokal-quick-start)
- [9. Otomasi Pengujian & Verifikasi Mutu](#9-otomasi-pengujian--verifikasi-mutu)
- [10. Kontak & Pengembang](#10-kontak--pengembang)
- [Lisensi](#lisensi)

---

## 1. Filosofi & Konsep: Dari Meja Admin ke Terminal

Sebagian besar template portofolio modern dipenuhi dependensi puluhan megabyte, animasi berlebihan yang membebani CPU, serta klaim keahlian abstrak tanpa verifikasi. **nang.dev** mengambil haluan berlawanan (*artisanal web craftsmanship*):

1. **Zero Framework & Zero Build Step:** Dibangun murni dengan HTML5 semantik, CSS3 modern (*CSS Custom Properties, Fluid Clamp Typography, CSS Grid/Flexbox*), dan JavaScript ES6+. Tidak ada bundler, tidak ada `node_modules`, tidak ada proses kompilasi lambat. Cukup berkas statis yang langsung dieksekusi mesin peramban.
2. **Purpose Before Polish:** Keindahan visual hadir untuk memperjelas narasi, bukan menutup kekosongan substansi. Setiap kartu proyek memuat konteks riil, tautan repositori, hingga catatan keterbatasan data secara transparan.
3. **Evidence Before Confidence:** Menampilkan data nyata—seperti studi kasus analisis penjualan dengan metrik terperinci (Rp1,48 M net revenue, 4.097 transaksi unik, AOV ±Rp361 rb) yang rumus dan skrip kalkulasinya dapat ditelusuri di repositori terbuka.
4. **Respek Aksesibilitas:** Menyediakan fallback penuh untuk pengguna dengan preferensi `prefers-reduced-motion: reduce`, kontras warna terkalibrasi WCAG AA, navigasi ramah keyboard, dan struktur heading semantik.

---

## 2. Arsitektur Teknis & Alur Sistem

Sistem runtime di sisi klien bekerja secara deterministik dan terkoordinasi tanpa race conditions:

```mermaid
flowchart TD
    A["🚀 Browser Request (index.html)"] --> B["⚡ Inline Script (Head)<br/>Baca 'nang-theme' dari LocalStorage<br/>Cegah Flash of Unstyled Content (FOUC)"]
    B --> C["🎨 CSS Token Engine<br/>Inisialisasi Variabel Tema: 'Sore' vs 'Malem'"]
    C --> D["🖥️ DOM Content Loaded"]
    
    D --> E["✨ Runtime Animasi Fisika<br/>- Kanvas Partikel Starfield (60 FPS)<br/>- Kursor Magnetik & 3D Card Tilt<br/>(Dinonaktifkan jika Reduced Motion)"]
    D --> F["👁️ IntersectionObserver Manager<br/>- Scroll Reveal Sections<br/>- Trigger Terminal Simulation<br/>- Active Nav Spy Indicator"]
    D --> G["🌐 I18n Engine (js/i18n.js)<br/>Inject Data Dwi-Bahasa (ID/EN)<br/>Sinkronisasi State LocalStorage"]
    D --> H["📦 Async Widget Loaders<br/>- Fakta Sains (science-facts.json)<br/>- Ayat Hari Ini (Al-Quran Cloud API)"]
```

---

## 3. Fitur Utama Berdasarkan Modul

### 3.1. Mesin Tema Ganda ("Sore & Malem") & Gambar Kota
- **Kota yang digambar garis:** Bekasi versi isometrik (Kalimalang, rel, pabrik, gudang, masjid, sekolah) digambar di Canvas 2D oleh `assets/kota.js`, tanpa file gambar dan tanpa library. `assets/panggung.js` memasangnya ke halaman mana pun lewat atribut `data-kota="gudang"` dan mengatur kamera, tombol "Jeda gerak", serta `prefers-reduced-motion`.
- **Tema Sore (terang):** kertas `#f3f1e6`, tinta hijau tua `#23281f`, aksen genteng `#a8431f`.
- **Tema Malem (gelap):** kota yang sama waktu malam `#111a1e`, lampu jalan dan jendela menyala kuning `#ffd98a`.
- **Tiap tulisan punya tempat:** baris jurnal di beranda memakai `data-di`, header artikel memakai `data-kota`. Tulisan baru cukup diisi salah satu nama tempat di `assets/kota.js`.
- **Kartu bagikan:** `assets/bagikan.js` menggambar kartu Stories 1080×1920 dari judul, pembuka, dan `data-kota` tiap tulisan, lalu mengirimnya ke WhatsApp, Instagram Stories (lewat menu bagikan HP), atau disimpan.
- **Tepuk & komentar:** `assets/jejak.js` muncul di bawah tiap tulisan kalau API di `functions/` menjawab. Butuh binding D1 bernama `DB` (tabelnya di `functions/skema.sql`) dan rahasia `KUNCI_MEJA` minimal 16 huruf. Tesnya `tools/test_jejak.mjs`, jalankan ke `wrangler pages dev` lokal.
- **Versi aset:** Cloudflare menyimpan CSS/JS 4 jam, jadi naikkan `?v=` di semua halaman tiap kali `assets/` berubah.
- **Tema Sinkron Antar-Laman:** Laman utama dan setiap artikel di `journal/` punya toggle tema sendiri yang membaca & menulis kunci `localStorage` yang sama (`nang-theme`), jadi pilihan Sore/Malem ikut terbawa saat pindah halaman.

### 3.2. Kanvas Partikel Interaktif & Fisika Kursor Magnetik
- **Kanvas Partikel (*Starfield/Dust*):** Render partikel debu prosedural di latar belakang yang saling terhubung dengan garis konstelasi saat berdekatan. Partikel memiliki gaya tolak halus saat didekati kursor pengguna.
- **Mikro-Interaksi Kursor (Desktop):** Dot kursor kustom dengan *trailing ring* berbasis interpolasi pegas (*linear interpolation damping*).
- **Tombol Magnet & 3D Tilt Card:** Elemen interaktif bergeser secara halus mengikuti vektor arah kursor, dan kartu proyek memiliki perspektif 3D dinamis saat di-*hover*.

### 3.3. Terminal Interaktif Autentik (`whoami`)
- Mesin emulator terminal di seksi *About* yang mengetik perintah secara asinkron dengan jeda waktu natural (*human-like typing speed*).
- Menampilkan profil riil melalui perintah sistem: `whoami`, `cat skills.txt`, `uname -r`, `echo $GOAL`, dan `uptime`.
- Terpicu secara otomatis melalui `IntersectionObserver` hanya saat seksi tampak di layar pengguna, serta mendukung pergantian bahasa ID/EN secara instan.

### 3.4. Widget Edukasi & Refleksi Mandiri
- **Widget Fakta Sains:** 
  - Mengambil data dari berkas lokal terkurasi [`science-facts.json`](science-facts.json) berisi ratusan fakta ilmiah lintas disiplin (Astronomi, Fisika, Biologi, Sains Data).
  - Algoritma pengacakan Fisher-Yates shuffle memastikan fakta tidak berulang sebelum seluruh koleksi ditampilkan.
  - Lengkap dengan rujukan sumber resmi (NASA, USGS, Smithsonian, OpenStax).
- **Widget Ayat Hari Ini:**
  - Integrasi REST API Al-Quran Cloud (`api.alquran.cloud`).
  - Penentuan ayat harian berbasis kalkulasi modular hari dalam tahun (*day-of-year algorithm*), dilengkapi tombol eksplorasi ayat acak dan teks terjemahan bahasa Indonesia.

### 3.5. Mesin Dwi-Bahasa (ID / EN) Tanpa Reload
- Mesin i18n berbasis atribut `data-i18n` yang mengganti konten teks di seluruh DOM secara reaktif tanpa memuat ulang laman.
- Preferensi bahasa disimpan di `localStorage` dan sinkron dengan tombol navigasi utama.

### 3.6. Suite Alat Bantu Web Interaktif (Tools)
Repositori ini tidak hanya memuat portofolio, tetapi juga menyajikan utilitas web mini fungsional:
1. **[Kalkulator Modal Usaha (`tools/kalkulator-modal/`)](tools/kalkulator-modal/index.html):** Aplikasi kalkulasi modal bisnis sinkron untuk perencanaan kas, laba kotor/bersih, dan estimasi perputaran modal.
2. **[Gold Calculator (`tools/gold/`)](tools/gold/index.html):** Aplikasi pemantau & kalkulator investasi emas: perhitungan keuntungan/kerugian riil, simulasi DCA (*Dollar Cost Averaging*), dan proyeksi harga.
3. **[Lab Sandi (`tools/lab-sandi/`)](tools/lab-sandi/index.html):** Lab interaktif untuk belajar kriptografi dalam bahasa Indonesia: tujuh sandi (Atbash, Caesar, Vigenère, Substitusi, Rail Fence, Base64, SHA-256) dengan peta cara kerja huruf per huruf, enam artikel pendek, dan tes otomatis untuk logikanya. [Dokumentasi lengkap](tools/lab-sandi/README.md).

### 3.7. Easter Eggs & Mikro-Interaksi
- **Konami Code (`↑ ↑ ↓ ↓ ← → ← → B A`):** Memicu pesan interaktif tersembunyi bagi penjelajah web yang teliti.
- **Live Bekasi Clock:** Jam digital di bagian footer yang tersinkronisasi presisi dengan zona waktu WIB (`Asia/Jakarta`).
- **Secret DevTools Greeting:** Pesan konsol berformat gaya retro khusus untuk pengunjung yang menginspeksi Developer Tools.

---

## 4. Etalase Portofolio & Bukti Kerja

### 4.1. Studi Kasus Utama: Sales Reporting 2024
Analisis menyeluruh terhadap performa transaksi penjualan bisnis ritel untuk mengungkap pola tersembunyi pada pendapatan, musim belanja, dan dinamika saluran penjualan.

| Metrik Kunci | Nilai Laporan | Keterangan & Definisi |
| :--- | :--- | :--- |
| **Net Revenue** | **Rp1.487.610.000** | Total omset bersih setelah pemotongan diskon dan voucher |
| **Pesanan Unik** | **4.097 Order** | Jumlah nomor transaksi unik yang tercatat di sistem |
| **Volume Produk** | **6.272 Unit** | Total kuantitas barang fisik yang berhasil didistribusikan |
| **AOV (Average Order Value)** | **±Rp361.000** | Rata-rata nilai belanja per transaksi pelanggan |

- **Metodologi & Stack:** Python, Pandas, Matplotlib, Data Cleaning (validasi skema CSV/Excel, penanganan missing values, konversi tipe tanggal & float).
- **Fokus Analisis:** Tren performa bulanan vs lonjakan musiman, perbandingan efektivitas diskon/voucher terhadap Gross Retail Value, serta analisis kontribusi pareto produk.
- **Repositori Lengkap:** [github.com/bushidoways/sales-reporting-2024-nang](https://github.com/bushidoways/sales-reporting-2024-nang)

### 4.2. Katalog Proyek Pendukung

| Proyek | Kategori | Stack Teknologi | Ringkasan Fungsi |
| :--- | :--- | :--- | :--- |
| **Web Scraper & OSINT Tool** | Automation / Data | Python, BeautifulSoup, Requests | Pengumpulan data publik terstruktur dari web untuk investigasi pola open-source intelligence. |
| **Ubuntu Dev Setup & Dotfiles** | Linux / DevOps | Bash Shell, Linux Dotfiles | Skrip otomasi penyiapan mesin kerja Linux baru dari nol dalam hitungan menit. |
| **Inventory Tracker CLI** | Data / CLI | Python, SQLite, Tabulate | Utilitas terminal untuk manajemen pencatatan stok barang, transaksi masuk/keluar, dan ekspor CSV. |
| **Auto Report Generator** | Automation | Python, Google Sheets API, SMTP | Skrip penjadwalan otomatis yang mengolah rekap penjualan harian dan mengirim ringkasan via email. |
| **EDA: Tren Komoditas Pasar** | Data Science | Python, Pandas, Seaborn, Matplotlib | Analisis data eksploratif tren fluktuasi harga komoditas pangan pokok menggunakan dataset resmi BPS. |
| **Null Iris** | Mobile / Graphics | Kotlin, AGSL, WebGL2 | Live wallpaper Android berisi satu bola mata 3D yang digambar dengan karakter ASCII oleh satu shader, plus versi web desktop dan ekstensi GNOME. [Repo](https://github.com/bushidoways/null-iris) |
| **Lab Sandi** | Education / Web | HTML, CSS, JavaScript (vanilla), Web Crypto API | Playground kriptografi berbahasa Indonesia: ketik pesan, pilih sandi, dan lihat tiap huruf berpindah lewat visualisasi yang dihitung dari input. Logika sandi diuji dengan vektor uji standar. [Kode](tools/lab-sandi/) |

---

## 5. Direktori Esai & Jurnal Digital

Laman ini memuat artikel opini, panduan teknis, dan refleksi filosofis yang ditulis secara mendalam di subdirektori [`journal/`](journal/):

1. **[Kenapa Berakhir di Linux](journal/kenapa-linux.html)** *(Essay · 5 Menit)*: Argumen pragmatis di balik transisi sistem operasi utama: efisiensi alokasi memori, transparansi sistem, dan kebebasan kendali mesin kerja.
2. **[Saat Data Mulai Mengubah Cara Kerja](journal/dari-gudang-ke-pandas.html)** *(Notes · 7 Menit)*: Titik balik saat pekerjaan administratif gudang dan tabel spreadsheet manual bertransformasi menjadi skrip otomatisasi Python.
3. **[OSINT untuk Pemula](journal/osint-untuk-pemula.html)** *(Guide · 4 Menit)*: Dasar-dasar riset intelijen sumber terbuka (*Open Source Intelligence*) dan relevansinya bagi analis data.
4. **[Kemiskinan Struktural: Kenapa Usaha Individu Saja Tidak Cukup?](journal/kemiskinan-struktural.html)** *(Essay · 4 Menit)*: Telaah sosio-ekonomi mengenai hambatan sistemik, distribusi modal, dan batasan mobilitas sosial vertikal.
5. **[Surah Al-Kahfi](journal/al-kahfi.html)** *(Reflection · 5 Menit)*: Catatan reflektif mengenai wahyu yang dibaca berkala sebagai panduan navigasi moral dan mental di tengah krisis.

---

## 6. Spesifikasi Tipografi & Desain Token

### Tipografi Editorial Terkurasi
- **Judul & isi tulisan:** `Newsreader` (Google Fonts).
- **Antarmuka:** `Plus Jakarta Sans` (Google Fonts).
- **Monospace Code:** `JetBrains Mono` — Digunakan pada terminal, tag keahlian, dan representasi data tabular.
- **Arabic Script:** `Amiri` — Render teks ayat Arab dengan kaligrafi Naskh yang presisi pada widget Al-Quran.

### Matriks Desain Token (CSS Custom Properties)

| Token CSS | Tema Sore (`html[data-theme="sore"]`) | Tema Malem (`html[data-theme="malem"]`) | Peran / Kegunaan |
| :--- | :--- | :--- | :--- |
| `--kertas` | `#f3f1e6` | `#111a1e` | Latar halaman |
| `--kertas2` | `#e6e4d4` | `#19262a` | Latar blok |
| `--tinta` | `#23281f` | `#dfe8e2` | Teks utama & garis |
| `--tinta2` | `#575c4f` | `#a0b1ac` | Teks pendukung |
| `--genteng` | `#a8431f` | `#ff9a6b` | Aksen, penanda, fokus |
| `--isi` | `#23281f` | `#ffd98a` | Isi tombol utama |

Token lama (`--bg`, `--text`, `--accent`, dst) dipetakan ke token ini di `assets/kota.css`.

---

## 7. Struktur Repositori

```
porto/
├── index.html                   # Laman beranda utama (Markup, CSS Tokens, & Core Scripts)
├── favicon.svg                  # Identitas grafis vektor portofolio
├── science-facts.json           # Basis data kurasi fakta sains mandiri
├── README.md                    # Dokumentasi komprehensif proyek
├── LICENSE                      # Lisensi MIT, khusus kode
├── LICENSE-KONTEN.md            # Hak cipta tulisan, CV, dan peta kota
│
├── assets/                      # Aset global & modul tema bersama
│   ├── kota.css / kota.js      # Tema & mesin gambar kota
│   ├── panggung.js             # Pemasang gambar kota, kamera, dan tombol jeda
│   ├── grafik-gudang.js        # Gudang jadi grafik penjualan 2024 pas di-scroll
│   ├── jurnal.css              # Gaya semua artikel jurnal
│   ├── bagikan.css / bagikan.js # Panel & kartu gambar "Bagikan" di jurnal
│   ├── jejak.css / jejak.js    # Tepuk tangan & komentar di jurnal
│   ├── tools.css / tools.js    # Gaya halaman tools
│   ├── og-cover.png             # Gambar Open Graph untuk pratinjau media sosial
│   ├── site-theme.css           # (Legacy) token tema bersama, tidak lagi dimuat laman mana pun
│   └── site-theme.js            # (Legacy) toggle tema bersama, tidak lagi dimuat laman mana pun
│
├── functions/                   # API tepuk & komentar (Cloudflare Pages Functions + D1)
├── meja/                        # Halaman moderasi komentar, butuh kunci
│
├── js/                          # Modul skrip pembantu
│   └── i18n.js                  # Modul sistem alih-bahasa (ID / EN)
│
├── journal/                     # Artikel esai, analisis, & catatan reflektif
│   ├── favicon.svg              # Favicon subdirektori jurnal
│   ├── al-kahfi.html            # Catatan refleksi Surah Al-Kahfi
│   ├── dari-gudang-ke-pandas.html # Esai transisi operasional ke data
│   ├── kemiskinan-struktural.html# Esai analisis sosio-ekonomi
│   ├── kenapa-linux.html        # Esai pengalaman sistem operasi Linux
│   └── osint-untuk-pemula.html  # Panduan investigasi sumber terbuka
│
└── tools/                       # Mini apps & skrip otomasi pengujian
    ├── prepare_theme.py         # (Legacy) injektor tema bersama, JANGAN dijalankan: bikin toggle dobel
    ├── test_journal_themes.py   # Test suite Playwright otomasi lintas peramban
    ├── gold/                    # Mini App: Gold Investment Calculator
    │   └── index.html
    ├── kalkulator-modal/        # Mini App: Kalkulator Modal Usaha & Margin
    │   └── index.html
    └── lab-sandi/               # Mini App: Lab Sandi (kriptografi interaktif + artikel + tes)
        ├── index.html
        ├── assets/ wawasan/ tests/ docs/
        └── README.md
```

---

## 8. Panduan Menjalankan Lokal (Quick Start)

Karena proyek ini tidak membutuhkan kompilasi atau bundler, Anda dapat langsung menjalankannya menggunakan server HTTP statis apa pun:

### Prasyarat
- Peramban web modern (Google Chrome, Firefox, Safari, Edge, atau Brave).
- Python 3.x (tersedia secara bawaan di Linux dan macOS) atau ekstensi Live Server di VS Code.

### Menjalankan Proyek

1. **Clone repositori:**
   ```bash
   git clone https://github.com/bushidoways/porto.git
   cd porto
   ```

2. **Jalankan server lokal:**
   ```bash
   # Menggunakan Python 3 HTTP Server bawaan
   python3 -m http.server 8000
   ```

3. **Buka di peramban:**
   Akses `http://localhost:8000` pada peramban web Anda.

---

## 9. Otomasi Pengujian & Verifikasi Mutu

Kualitas tata letak dan fungsionalitas tema diverifikasi menggunakan test suite berbasis **Python Playwright** di [`tools/test_journal_themes.py`](tools/test_journal_themes.py). Saat ini suite dijalankan manual (belum ada workflow CI).

### Matriks Pengujian Lintas Lingkungan
Pengujian menguji seluruh berkas HTML (`index.html` dan seluruh berkas di `journal/`) dengan matriks skenario berikut:
- **3 Mesin Browser:** Chromium, Firefox, dan WebKit (Safari).
- **2 Ukuran Viewport:** Layar Ponsel (`390px`) dan Desktop Luas (`1440px`).
- **2 Preferensi Gerak:** `no-preference` dan `prefers-reduced-motion: reduce`.
- **Integritas Fungsional:**
  - Memastikan satu elemen `<h1>` semantik per halaman.
  - Verifikasi ketiadaan *horizontal overflow* (`scrollWidth <= innerWidth + 2`).
  - Uji pergantian tema Sore ke Malem secara visual dan verifikasi persistensi di `localStorage`.
  - Verifikasi transisi antar-laman jurnal tanpa kehilangan state tema.
  - Verifikasi nihil error JavaScript di konsol peramban dan tidak ada aset lokal berstatus HTTP 4xx/5xx.
  - Tangkapan layar otomatis (*full-page screenshot*) ke folder `test-results/`.

### Menjalankan Test Suite
```bash
# Pasang dependensi pengujian (Playwright)
pip install playwright
playwright install chromium firefox webkit

# Eksekusi suite pengujian
python3 tools/test_journal_themes.py
```

---

## 10. Kontak & Pengembang

Dikelola dan dikembangkan dengan dedikasi oleh:

**Anang Lesmana (Nang)**  
*Junior Data Analyst · Sales Reporting · Linux Enthusiast*  
📍 Bekasi, Jawa Barat, Indonesia  

- 🌐 **Situs Resmi:** [ananglesmana.my.id](https://ananglesmana.my.id)
- 🐙 **GitHub:** [@bushidoways](https://github.com/bushidoways)
- ✉️ **Email:** [hello@ananglesmana.my.id](mailto:hello@ananglesmana.my.id)
- 📸 **Instagram:** [@lesmanasaurus](https://www.instagram.com/lesmanasaurus/)

---

## Lisensi

Repositori ini memakai dua ketentuan:

- **Kode** berlisensi [MIT](LICENSE). Bebas dipelajari, dimodifikasi, dan dipakai ulang.
- **Tulisan, CV, dan ilustrasi peta kota** (termasuk `assets/kota.js`) adalah hak cipta Anang Lesmana dan tidak boleh diterbitkan ulang atau diubah tanpa izin. Rinciannya di [LICENSE-KONTEN.md](LICENSE-KONTEN.md).

<div align="center">
  <sub>01010100 01101000 01101001 01110011 &nbsp; 01101001 01110011 &nbsp; 01010000 01110010 01101001 01110110 01100001 01110100 01100101 &nbsp; 01010000 01110010 01101111 01110000 01100101 01110010 01110100 01111001</sub>
</div>
