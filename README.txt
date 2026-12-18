GIAT FLYER REPORT ULTG MALANG
====================

Paket ini berisi aplikasi statis untuk Cloudflare Workers/Pages.

FILE
- index.html : aplikasi utama.

PERBAIKAN V3
- Background SUTT/Gardu Induk bawaan tetap menggunakan efek blend; kolom upload background dihapus sesuai permintaan.
- Header memiliki pita merah-putih memanjang yang menyesuaikan jumlah foto yang berhasil dimuat (1–3 dan 4–6 foto).
- Logo PLN pada header diperbarui menjadi versi vektor; logo Danantara dan PLN Mobile tetap dipertahankan.
- Jika tepat 2 foto berhasil dimuat dan uraian pekerjaan diisi, foto ditata vertikal di kolom kiri dan uraian di panel kanan.
- Uraian pekerjaan memakai pembungkusan teks dan ukuran huruf adaptif untuk teks panjang.
- Nama petugas piket dibungkus di dalam panel biru dan ukuran huruf menyesuaikan.
- Penyegaran tipografi dan beberapa elemen visual.

DEPLOY
- Upload isi ZIP ini melalui Cloudflare Worker static assets / Cloudflare Pages.
- Pastikan index.html berada di root paket (bukan di dalam folder bertingkat).
- Setelah deploy, buka alamat workers.dev untuk menguji.

CATATAN
- File foto background dan foto kegiatan dipilih dari perangkat saat menggunakan aplikasi.
- Foto pilihan pengguna diproses lokal di browser untuk preview/ekspor.
- Ekspor PNG memakai html2canvas dari CDN; koneksi internet diperlukan saat pustaka pertama kali dimuat.
 Tes koneksi otomatis GitHub ke Cloudflare.
