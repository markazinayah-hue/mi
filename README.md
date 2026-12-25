# Data Aplikasi Markaz Inayah

Repositori data aplikasi web Markaz Inayah (markazinayah.com), disajikan ke
pengunjung lewat jsDelivr supaya server WordPress tidak lagi menyimpan dan
menulis ulang halaman data yang sangat besar.

## Isi

- `cari-kitab/` — data aplikasi Cari Kitab: 447 berkas artikel Indonesia
  (`data-indonesia-1.json` … `data-indonesia-447.json`, total 13.390 artikel),
  indeks judul Jelajah (`data-judul.json`), indeks syekh (`data-syekh.json`),
  indeks topik/kata kunci pencarian (`topik-indo.json`), dan `manifest.json`
  (jumlah kunci, ukuran, SHA-256 tiap berkas).

Data ini sama persis dengan yang sebelumnya tersimpan sebagai halaman data
WordPress `/cari-kitab-data-indonesia-N/`, `/cari-kitab-data-judul/`, dan
`/cari-kitab-data-syekh/`. Isi ilmiah tidak diubah dalam pemindahan ini.

## Cara pakai

Pembaca di WordPress memuat berkas dari jsDelivr dengan commit yang dipin:

`https://cdn.jsdelivr.net/gh/markazinayah-hue/mi@<commit>/cari-kitab/data-indonesia-<N>.json`

Gelombang baru cukup menambah berkas JSON di sini dan memperbarui pin commit
di pembaca; tidak ada lagi halaman data besar yang ditulis ke WordPress.
