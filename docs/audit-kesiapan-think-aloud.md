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

## Rekap hambatan terdokumentasi untuk Subbab 5.7

Rekap ini memakai dokumen R01–R20 aktif dan transkrip sesi sebagai bukti pendamping. Satu responden dihitung sekali per kode pada masing-masing prototipe. Hasil tugas dan dampak dapat tetap terbuka bila kejadian hambatannya sudah jelas. Kasus dengan atribusi atau jenis kejadian yang belum jelas ditahan. Angka menunjukkan jumlah kasus terdokumentasi.

| Kode hambatan | A | B |
| --- | --- | --- |
| Pencarian atau filter tidak menemukan hasil | R01, R04, R07, R08, R09, R12, R14, R16, R17 | R02, R03, R04, R07, R11, R13, R14, R15, R18, R20 |
| Kesulitan mengisi harga | R06, R12 | R10 |
| Bingung menerapkan atau mereset filter | R11, R14 | R14, R18 |
| Kesulitan mengenali kontrol pengurutan | R16, R19 | R13, R15, R18 |
| Keraguan tentang fungsi atau status Simpan | R01, R03, R04, R12, R19 | — |
| Gagal memuat hasil, perlu coba lagi | — | R09 |

- **Hasil kosong.** Contoh R01 A · TA-01 pada 00:10–00:26, R12 A · TA-01 pada 00:49–00:52, serta R11 B · TA-01 pada 00:23–01:01. Dua hasil kosong R13 di B dihitung satu kali. R05 A ditahan karena bagian hasil kosong dan pertanyaan format harga belum jelas atribusinya. R05 B membicarakan hasil kosong sebagai pengandaian.
- **Isian harga.** Contoh R06 A pada 02:20 dan R12 A pada 01:15 dari transkrip, serta R10 B pada 02:50 dari catatan. Arahan format pada R13 B belum cukup untuk memastikan kesalahan atau keraguan responden.
- **Penerapan dan reset.** R11 A menanyakan pembaruan hasil pada 00:38. Pertanyaan R14 muncul di catatan A pada 01:39 dan pada transkrip B pada 01:18 dengan giliran pembicara yang dapat diatribusikan. R18 B menjelaskan pada 05:34 bahwa ia sempat mengira panel buka-tutup mereset filter.
- **Pengurutan.** R16 A dan R15 B mendapatkan petunjuk letak Urutkan. R19 A meminta klarifikasi istilah. R13 B sempat mencari kontrol, sedangkan R18 B mengatakan sempat mencarinya di bagian bawah. Instruksi rutin untuk mengurutkan hasil dan pilihan klik yang belum jelas konteksnya tidak dihitung.
- **Fungsi atau status Simpan.** R01 A dan R19 A mengonfirmasi fungsi tombol. R03 A, R04 A, dan R12 A menyinggung kondisi simpan yang tidak mereka duga atau yang memerlukan klarifikasi. R14 ditahan karena pemetaan pertanyaan status simpan antar sumber masih perlu cek. R17 B memilih properti yang sudah tersimpan dan diarahkan pindah, dengan respons terhadap status simpan yang belum jelas.
- **Gagal memuat.** Catatan R09 B menunjukkan aksi Coba lagi pada 00:49 setelah hasil gagal dimuat pada 00:47. Kasus ini dihitung terpisah dari pencarian yang memberikan nol hasil.

Kriteria tugas yang terlewat masih ditinjau di matriks hasil tugas. Frekuensi di sini juga belum menjadi rekap keberhasilan tugas atau penilaian dampak final. Rekap ini menggantikan angka dari pengodean transkrip sebelum pergantian R01.
