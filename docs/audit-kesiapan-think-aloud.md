# Audit kesiapan catatan Think Aloud

Audit diperbarui pada 13 Desember 2026 berdasarkan [ekspor catatan Think Aloud](think-aloud-catatan/) dan [prosedur pengodean di Bab V](../apps/skripsi-exel/bab5.tex). Rekaman asli masih diperlukan untuk mengonfirmasi bagian yang ditandai.

## Kelengkapan dokumen

- R01–R20 aktif tersedia tanpa ID ganda setelah menggunakan [Sandhika sebagai R01](think-aloud-catatan/sandhika.docx). Ekspor Alfredo yang masih ada di folder dikeluarkan dari rekap. Ada 40 sesi dan 200 baris tugas, dengan 100 baris pada masing-masing prototipe.
- Sebelas responden menjalani urutan A lalu B dan sembilan menjalani B lalu A.
- Semua 200 baris memiliki isian di kolom hasil, kode, dan dampak. **R09 · B · TA-03** sudah dilengkapi. Catatan mencantumkan hasil harga terendah pada 01:03, kode *tanpa hambatan*, dan dampak *–*. Status ini berasal dari catatan tertulis.
- Pencarian frasa seperti *belum bisa dinilai* dan *perlu cek video* mendeteksi 95 baris, yaitu 45 pada A dan 50 pada B. Sebagian frasa hanya merujuk pada satu unsur, misalnya dampak atau status akhir. Jumlah penanda ini berfungsi sebagai antrean audit. Setiap unsur dinilai dari buktinya sendiri.

## Prioritas pemeriksaan sebelum rekap

| Responden · sesi · tugas | Yang perlu diputuskan |
| --- | --- |
| R01 · A dan B · metadata | Ekspor Sandhika masih mencantumkan 6 Oktober 2026 dan satu transkrip gabungan. CSV mencatat 13 Desember 2026. Rekaman terpisah tersedia sebagai [transkrip A](transkrip/Sandhika_Rizqi_Ramadhan_Kelompok-A_Prototipe-A.txt) dan [transkrip B](transkrip/Sandhika_Rizqi_Ramadhan_Kelompok-A_Prototipe-B.txt). |
| R01 · A · TA-01 | Hasil muncul pada 00:26 setelah moderator meminta menurunkan jumlah tamu dari sepuluh ke dua. Gunakan *selesai setelah dibantu* jika jumlah tamu fleksibel. Jika sepuluh tamu merupakan syarat tugas, kriteria awal belum terpenuhi. |
| R01 · A · TA-04 | Catatan menyebut status simpan bertahan dan memberi kode *tanpa hambatan*. Transkrip A memuat pertanyaan tentang fungsi Simpan dan arahan memilih properti kedua pada 01:53–02:05. Cocokkan bagian ini dengan rekaman sebelum menetapkan bantuan dan dampak. |
| R09 · A · TA-02 | Selesai menurut catatan terbaru. Hasil muncul pada 01:50 setelah penyesuaian harga minimum. Jenis penyelesaian masih perlu dilengkapi karena kode menyebut petunjuk, sedangkan kolom bantuan belum mencatat petunjuk pemulihan setelah hasil kosong pada 01:00. |
| R10 · B · TA-03/04, A · TA-02 | Di TA-03 ada arahan mengganti lokasi pada 03:57, setelah hasil pertama terlihat. Cek apakah arahan itu menentukan keberhasilan atau hanya percobaan tambahan. Lengkapi rincian bantuan TA-04 dan kriteria yang terlewat pada TA-02 A. |
| R11 · A · TA-04 | Status simpan terlihat pada percobaan kedua. Bedakan pengulangan untuk memeriksa bukti dari pengulangan akibat kesulitan responden sebelum menetapkan dampak. |
| R11 · B · TA-02 | Hasil muncul pada 02:10. Tinjau apakah memilih urutan harga tertinggi pada 01:14 sempat menghambat tugas atau merupakan eksplorasi singkat. |
| R12 · A dan B · TA-01 | A mendapat hasil setelah jumlah tamu dihapus. B mendapat hasil tanpa lokasi. Jika kedua kriteria diwajibkan pada kedua sesi, keduanya gagal memenuhi kriteria tugas. Cocokkan kembali dengan instruksi yang disampaikan. |
| R15 · B · TA-03 dan R16 · A · TA-03 | Masing-masing catatan memuat arahan tentang letak *sort*. Jika arahan muncul untuk membantu responden yang sedang mencari kontrol dan kriteria akhir terpenuhi, gunakan hasil *selesai setelah dibantu*. |
| R17 · A · TA-01 dan B · TA-04 | Periksa apakah hasil setelah kata kunci diganti menjadi “villa” masih memenuhi lokasi yang diminta. Di B, konfirmasi apakah properti lain akhirnya disimpan dan statusnya teramati saat kembali. |

## Kode awal untuk diseragamkan

| Kode | Bukti yang diperlukan |
| --- | --- |
| Pencarian kata kunci tidak menemukan hasil | Hasil kosong tercatat saat pencarian memakai kata kunci, beserta respons pengguna jika ada. |
| Hasil kosong saat filter aktif | Hasil kosong muncul dengan kriteria filter aktif. Catat konfigurasi dan langkah pemulihan yang terlihat. |
| Kriteria tugas terlewat | Kriteria yang diwajibkan lewat instruksi tidak dipenuhi pada akhir tugas. |
| Mengira filter diterapkan otomatis | Ucapan atau tindakan menunjukkan pengguna mengharapkan hasil berubah sebelum mengirim formulir. |
| Kesulitan menemukan kontrol pengurutan | Pengguna mencari atau menanyakan letak kontrol pengurutan. |
| Ragu terhadap status wishlist | Ucapan atau tindakan pengguna menunjukkan keraguan tentang status simpan. Apabila pengamat kehilangan tampilan status saja, catat sebagai keterbatasan observasi. |

## Dasar rekap

1. Untuk tiap baris, tetapkan hasil tugas, kode, dampak, dan sumber bukti. Pisahkan instruksi rutin atau pengingat berpikir keras dari petunjuk pemulihan yang membantu responden melanjutkan.
2. Laporkan penyelesaian mandiri dan penyelesaian dengan bantuan secara terpisah. Untuk tingkat penyelesaian total, bagi keduanya dengan jumlah tugas yang selesai atau gagal. Laporkan jumlah tugas yang tidak dijalankan dan yang tidak bisa dinilai secara terpisah.
3. Untuk tiap kode hambatan, hitung seorang responden paling banyak sekali per prototipe. Temuan dengan prototipe yang belum pasti dapat dibahas secara kualitatif dengan menyebutkan keterbatasan buktinya.
4. Setelah keputusan audit selesai, hitung kembali tabel dan grafik Bab V dari catatan yang ditetapkan. Gunakan UEQ sebagai konteks persepsi pengguna dan laporkan cakupan bukti Think Aloud secara tersendiri.
