# Data Aplikasi Markaz Inayah

Repositori data aplikasi web Markaz Inayah (markazinayah.com), disajikan ke
pengunjung lewat jsDelivr supaya server WordPress tidak lagi menyimpan dan
menulis ulang halaman data yang sangat besar. Website hanya memegang halaman
pembaca; Claude menyambungkan pembaca ke data di sini. Halaman data WordPress
lama jangan dihapus sebelum pembaca jsDelivr terbukti stabil di HP pengunjung.

## Isi

- `cari-kitab/` — 447 berkas artikel Indonesia (13.390 artikel), indeks
  judul, indeks syekh, indeks topik 2 bagian, `manifest.json`.
  Commit lengkap: `e8921e8a505e8e212052ae7e12add44e56ffd31a`.
- `muqarrar/` — data terjemahan Muqarrar Indonesia: 47 berkas JSON
  (44 halaman data asal; `data-terjemahan-3` dipecah 3 bagian dan
  `data-terjemahan-7` dipecah 2 bagian per kunci), 982 kunci,
  37.662.713 byte, `manifest.json` (byte/kunci/SHA-256 tiap berkas).
  Commit: `f3c4102eaabd9bdb06fc46209ed829392830704c`.
- `manhajiah/` — data Manhajiah Indonesia: 24 berkas JSON
  (`alaql-data-*.json`, termasuk transkripsi 1–6), 239 kunci,
  10.590.566 byte, `manifest.json`.
  Commit: `0c2b9d7d0159748e0c5793e61f6735606c97e762`.
- `belajar-bahasa-arab/` — data lazy Belajar Bahasa Arab: 20 berkas
  (indeks dipecah 2 bagian per kunci, bergambar 3 berkas, percakapan, uslub,
  nasehat, bacaan, usia, kursus 1–10 fragmen HTML), 7.420.961 byte,
  `manifest.json`. Halaman utama tetap di WordPress.
  Commit: `e82ae9da22b14cf57f42a303184ff0f2c1c1fcaa`.

Belum di sini: Bekal Nusuk (menunggu Claude selesai di sana), Bekal Desember,
Portal Akademi, Zakat, Tanya, Mimbar (tetap WordPress), Stiker (ZIP Drive).

## Cara pakai

`https://cdn.jsdelivr.net/gh/markazinayah-hue/mi@<commit>/<aplikasi>/<berkas>`

Catatan jsDelivr 25 Des 2026: repo total sudah >50 MB; sebagian berkas besar
pada commit terpin bisa menjawab 403 "Package size exceeded the configured
limit of 50 MB" (terbukti pada `belajar-bahasa-arab/indeks-bagian2.json`
di commit e82ae9d), sedangkan `@main` untuk berkas yang sama menjawab 200
dengan hash identik. Uji tiap URL terpin sebelum dipasang; bila 403, pakai
`@main` atau pertimbangkan repo per aplikasi di bawah 50 MB.

Isi ilmiah tidak diubah dalam pemindahan ini.
