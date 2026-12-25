# Catatan untuk Claude — data aplikasi Markaz Inayah

Alamat data utama (GitHub Pages, aktif 25 Des 2026):
`https://markazinayah-hue.github.io/mi/<aplikasi>/<berkas>`
Contoh: `.../mi/muqarrar/data-terjemahan-3-bagian3.json`,
`.../mi/cari-kitab/manifest.json`, `.../mi/manhajiah/manifest.json`,
`.../mi/belajar-bahasa-arab/manifest.json`.
CORS `Access-Control-Allow-Origin: *` terverifikasi. Sesudah push baru,
Pages butuh beberapa menit membangun ulang sebelum berkas terbaru tampil.

Jangan pakai jsDelivr sebagai alamat utama: repo >50 MB, jsDelivr
menolak sebagian berkas (403 package size). jsDelivr hanya cadangan.

Isi repo: cari-kitab/, muqarrar/, manhajiah/, belajar-bahasa-arab/,
masing-masing dengan manifest.json (byte/kunci/SHA-256).
Muqarrar: data-terjemahan-<N>.json; N=3 gabung bagian1..3, N=7 gabung
bagian1..2. Perbaikan terjemahan terbaru: Al-Khulashah hlm 191–421 dan
Syarah Nazham Al-Ajurrumiyyah 172 hlm (lihat
muqarrar/catatan-perbaikan-alkhulasa.md); catatan ragu perlu Tim Ilmiah
sebelum tayang. Halaman data WordPress lama jangan dihapus sebelum
pembaca dari alamat ini terbukti stabil di HP pengunjung.
