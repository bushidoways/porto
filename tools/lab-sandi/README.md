# Lab Sandi

Lab interaktif berbahasa Indonesia untuk belajar kriptografi. Ketik pesan, pilih satu dari tujuh sandi, dan lihat tiap huruf berpindah lewat peta cara kerja yang dihitung langsung dari inputmu.

> **English summary:** An interactive Indonesian-language playground for learning classical ciphers and hashing (Atbash, Caesar, Vigenère, substitution, rail fence, Base64, SHA-256). Vanilla HTML/CSS/JS with no dependencies, all computation in the browser, tested logic layer, and six short explainer articles.

**Demo:** [ananglesmana.my.id/tools/lab-sandi](https://ananglesmana.my.id/tools/lab-sandi/)

![Beranda Lab Sandi: kop koran, huruf asli dicetak putih di petak hitam, hasil geseran Caesar dicetak merah di bawahnya](docs/screenshots/01-hero.png)

## Apa yang bisa dilakukan

| Sandi | Jenis | Kunci | Peta cara kerja |
|---|---|---|---|
| Atbash | substitusi, alfabet dibalik | tanpa kunci | alfabet asli di atas alfabet terbalik |
| Caesar | substitusi, geser tetap | jumlah geseran | baris alfabet digeser sesuai kunci |
| Vigenère | substitusi, geser berganti | kata kunci | huruf pesan, huruf kunci yang diulang, dan geseran per huruf |
| Substitusi | alfabet dari kata kunci | kata kunci | pemetaan A sampai Z |
| Rail Fence | transposisi | jumlah rel (2 sampai 10) | pola zig-zag per rel |
| Base64 | encoding, bukan enkripsi | tanpa kunci | karakter, byte, biner 8 bit, kelompok 6 bit, karakter Base64 |
| SHA-256 | hash, satu arah | tanpa kunci | hash, lalu perbandingan efek longsor dengan jumlah bit yang berubah |

Semua sandi punya mode enkripsi dan dekripsi (Base64: encode dan decode, SHA-256: hash saja karena memang tidak bisa dibalik). Di luar lab ada garis waktu tujuh sandi, dan [enam artikel Wawasan](wawasan/) tentang sejarah dan cara kerjanya.

| Lab: Vigenère | Lab: efek longsor SHA-256 |
|---|---|
| ![Lab Vigenère dengan peta pesan, huruf kunci, dan geseran](docs/screenshots/02-lab-vigenere.png) | ![Lab SHA-256 yang menandai huruf hash yang berubah setelah menambah satu titik](docs/screenshots/03-lab-sha256.png) |

## Kenapa proyek ini

Banyak alat enkripsi online hanya menampilkan hasil akhir, sehingga pengguna tidak melihat kenapa huruf A menjadi D. Lab Sandi mencoba menampilkan prosesnya: tiap sandi punya visualisasi sendiri yang dihitung dari teks yang sedang diketik, bukan gambar statis.

<!-- Tambahkan 2 sampai 3 kalimat motivasi pribadimu di sini: apa yang bikin kamu tertarik sama kriptografi atau sejarah sandi, dan apa yang ingin kamu pelajari lewat proyek ini. -->

## Keputusan teknis

**Logika dipisah dari tampilan.** `assets/js/ciphers.js` tidak menyentuh DOM, jadi bisa dijalankan di browser maupun Node dan diuji dengan vektor uji yang dikenal (HELLO + 3 = KHOOR, ATTACKATDAWN + LEMON = LXFOPVEFRNHR, SHA-256 untuk `abc` dan string kosong). Pola ekspor yang sama dipakai di dua lingkungan tanpa bundler.

**Input yang salah ditolak, bukan diam-diam dibetulkan.** Kunci kosong, jumlah rel di luar 2 sampai 10, atau teks Base64 rusak menampilkan pesan error yang spesifik. Decode Base64 memakai `TextDecoder` mode `fatal`, jadi data biner yang bukan UTF-8 dilaporkan, bukan diganti karakter pengganti.

**Peta cara kerja dihitung, bukan dihias.** Misalnya, "127 dari 256 bit berubah" pada demo efek longsor adalah hasil XOR dua hash yang dihitung saat itu juga.

**Menangani hasil asinkron yang datang tidak berurutan.** Hash SHA-256 dihitung lewat Web Crypto secara async. Setiap perhitungan membawa token, dan hasil yang sudah kedaluwarsa dibuang supaya output lama tidak menimpa yang baru.

**Aman untuk Unicode.** Rail Fence bekerja per code point (bukan per unit UTF-16), jadi emoji tidak merusak enkripsi dan dekripsi. Ini punya tes sendiri.

**Klaim privasi yang bisa diperiksa.** Font di-host sendiri dan tidak ada skrip pihak ketiga. Saat diuji di Chromium, halaman tidak membuat request ke luar `file://`.

**Aksesibilitas.** Elemen `<output>` untuk hasil, label pada semua kolom, fokus keyboard yang terlihat, tombol asli (bukan `div` yang dikasih `role`), dan `prefers-reduced-motion` dihormati. Kontras teks yang dihitung: 6,01 sampai 13,68 : 1; batas tombol sandi 3,82 : 1.

**Gerakan ikut menjelaskan.** Tiap sandi bergerak sesuai mekanismenya: pita alfabet Caesar meluncur (dan bisa ditarik untuk mengganti kunci), huruf Atbash bertukar kursi, kata kunci Vigenère dibagikan berulang, huruf Rail Fence turun ke relnya lalu ditunjukkan urutan bacanya, bit Base64 pindah dari kelompok 8 ke kelompok 6, dan bit SHA-256 yang berubah membalik. Petanya sudah lengkap sebelum animasi jalan, jadi `prefers-reduced-motion` tinggal mematikan gerakannya. Kode ada di `gerak.js`, memakai Web Animations API dengan kurva pegas yang dihitung sendiri.

**Kaca cuma di header.** Header berupa penggaris tipografi bening yang terisi tinta sesuai posisi scroll. Saat `prefers-reduced-transparency` atau `prefers-contrast: more` aktif, header kembali solid.

**Tanpa framework dan tanpa dependency runtime.** HTML, CSS, dan JavaScript biasa. Arah visualnya halaman teka-teki di koran yang dicetak dua tinta: huruf asli hitam penuh seperti huruf timah, hasil sandi merah, dan ukuran petak background sama dengan ukuran sel huruf. Serat kertas dan raster titik dibuat dengan SVG dan CSS, tanpa file gambar. Bayangan merah di kop meniru dua pelat cetak yang belum pas, lalu bertemu saat halaman dibuka.

## Wawasan

Enam artikel pendek di [`wawasan/`](wawasan/): Caesar, Vigenère, Base64, SHA-256, analisis frekuensi, dan sandi transposisi. Angka di artikel (misalnya 127 dari 256 bit pada demo SHA-256) dihitung dari `ciphers.js`, bukan dikarang. Tiap artikel punya tombol ke lab dengan sandi yang sudah terpilih, memakai parameter `?sandi=` (contoh: `index.html?sandi=vigenere#lab`). Widget Android bisa mengirim teks lewat bagian setelah `#` (`#lab&mode=decrypt&kunci=8&teks=...`), yang tidak ikut terkirim ke server. Artikel analisis frekuensi punya penghitung huruf interaktif.

## Struktur

```
index.html              halaman utama: hero, lab, garis waktu, daftar wawasan, catatan
assets/css/style.css    gaya (tema koran, versi terang dan gelap)
assets/js/tema.js       ganti tema, pilihannya sama dengan porto (nang-theme)
assets/js/ciphers.js    logika sandi murni, dipakai di browser dan Node
assets/js/app.js        UI lab, peta cara kerja, data tiap sandi
assets/js/gerak.js      animasi peta dan tarikan pita Caesar
assets/js/frequency.js  penghitung frekuensi huruf (halaman artikel)
assets/fonts/           Literata dan Courier Prime, self-hosted (lisensi SIL OFL)
wawasan/                enam artikel, satu folder per artikel
tests/                  tes logika sandi dan tes tautan
docs/screenshots/       gambar untuk README
```

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
npm start     # python3 -m http.server 8080
npm test      # node --test, butuh Node 18+
```

SHA-256 memakai Web Crypto API, yang tersedia di `https://`, `localhost`, dan `file://` pada browser modern.

## Pengujian

`npm test` menjalankan 13 tes bawaan Node (`node:test`), tanpa library tambahan:

- **Logika sandi (11 tes):** vektor uji klasik, bolak-balik enkripsi dan dekripsi, kunci tidak valid, emoji, UTF-8 pada Base64, dan SHA-256 untuk `abc` dan string kosong.
- **Tautan dan struktur HTML (2 tes):** semua `href` dan `src` relatif harus menunjuk ke file yang ada, dan tiap halaman punya `title`, deskripsi, dan tepat satu `h1`.

## Deploy

Proyek ini hidup di repo portofolio sebagai `tools/lab-sandi/` dan ikut ter-deploy bersama situs utama. Semua path relatif, jadi folder ini juga bisa berdiri sendiri di hosting statis mana pun. Kalau ingin pratinjau tautan yang lengkap, tambahkan `og:url` dan `og:image` di `index.html` setelah alamat finalnya pasti.

## Keterbatasan

- Tes otomatis hanya mencakup logika dan tautan. Tampilan (DOM, visualisasi, interaksi) diperiksa manual dan lewat skrip Playwright sekali jalan yang tidak disertakan di repo.
- Pembacaan screen reader belum diuji.
- Fakta sejarah di artikel Wawasan belum dilengkapi daftar rujukan. Periksa ke sumber primer sebelum dikutip.
- Sandi klasik di sini untuk belajar, bukan untuk melindungi data sungguhan. Alfabet pada sandi Substitusi dibuat dari kata kunci, jadi ruang kuncinya jauh lebih kecil dari 26!.

## Rencana berikutnya

- Tes end-to-end (Playwright) yang disimpan di repo.
- Sandi tambahan: Playfair dan transposisi kolom.
- Daftar rujukan di tiap artikel.

## Lisensi

Kode mengikuti lisensi MIT repositori induk ([`LICENSE`](../../LICENSE)). Font: SIL Open Font License 1.1 (lihat `assets/fonts/`).
