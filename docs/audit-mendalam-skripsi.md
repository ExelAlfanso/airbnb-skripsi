# Audit konsistensi dan ruang lingkup skripsi

**13 Desember 2026.** Audit mencakup naskah utama Bab I–VI, bagian awal PDF, template lokal, notebook, CSV UEQ, 40 laporan Lighthouse dari manifest utama, serta catatan dan audit Think Aloud. Angka Lighthouse yang disebut di bawah dihitung kembali dari laporan mentah. Hasil UEQ juga dijalankan ulang dari CSV terbaru. Pengecekan terhadap video asli dan verifikasi eksternal semua rujukan bukan bagian dari audit ini.

## Penilaian utama

Empat rumusan masalah sudah punya jalur jawaban. Revisi paling penting adalah menyamakan **apa yang direncanakan, apa yang benar-benar dilakukan, dan apa yang bisa disimpulkan dari buktinya**. Bab IV sudah cukup lengkap sebagai dokumentasi pengembangan. Detail tambahan paling dibutuhkan pada pelaksanaan dan pengodean Think Aloud, alur sampel UEQ, serta asal dan batas interpretasi angka transfer JavaScript.

## 1. Peta rumusan masalah ke bukti

| Rumusan masalah | Bukti dan jawaban saat ini | Yang perlu dijaga |
| --- | --- | --- |
| **RM1. Performa komputasional dan efisiensi sumber daya** | 20 blok Lighthouse berpasangan pada pemuatan awal katalog. Tiga metrik dengan selisih bervariasi belum menunjukkan bukti perbedaan setelah Holm. TBT dan CLS konstan pada presisi yang dilaporkan. Transfer JavaScript total lebih kecil pada Svelte pada konfigurasi ini. | Batasi kesimpulan pada route utama dengan enam kartu awal dari katalog 36 properti. Gunakan satuan dan sumber metrik yang tepat. Respons filter, sorting, wishlist, dan load more tidak diukur sebagai waktu interaksi. |
| **RM2. Perbandingan UX berdasarkan UEQ** | 20 pasangan terbaru, enam skala deskriptif, dan tiga uji eksploratif. Untuk Efficiency, Perspicuity, dan Dependability, *p* Holm adalah 0,9846, 0,9846, dan 0,7289. Ketiga CI individual 95% mencakup nol. | Pisahkan arah selisih pada sampel dari inferensi. Kesetaraan UX belum ditetapkan. Distribusi perangkat dan urutan dibaca sebagai konteks deskriptif. |
| **RM3. Hambatan UX berdasarkan Think Aloud** | Enam kategori terdokumentasi di Subbab 5.7. Pencarian atau filter kosong paling sering terlihat, 9 responden pada A dan 10 pada B. | Nyatakan cakupan observasi per prototipe, jejak bukti dan aturan pengodean, serta batas interpretasi angka nol. |
| **RM4. Implikasi pemilihan framework** | Transfer JavaScript yang tercatat memberi alasan praktis mempertimbangkan Svelte bila anggaran transfer penting. Bukti tentang waktu pemuatan dan UX berpasangan masih mengandung ketidakpastian. Hambatan tugas memberi arah perbaikan UX. | Jadikan jawaban bersyarat sesuai prioritas proyek. Kompleksitas kode, maintainability, dan ekosistem tidak diukur dalam eksperimen. |

Sumber naskah. [Bab I, Rumusan Masalah dan Batasan](../apps/skripsi-exel/bab1.tex), [Bab V, Hasil dan Pembahasan](../apps/skripsi-exel/bab5.tex), [Bab VI, Kesimpulan](../apps/skripsi-exel/bab6.tex).

## 2. Wajib dirapikan sebelum sidang

### P1. Cocokkan sampel rencana dengan sampel aktual

Bab V baris 264–285 memakai kalimat seolah 30 responden sudah diacak dan urutan seimbang di tiap strata. Bagian hasil mencatat target 30 dan sampel akhir 20. CSV menunjukkan realisasi berikut:

| Strata | A lalu B | B lalu A | Total |
| --- | ---: | ---: | ---: |
| Desktop high-end | 4 | 5 | 9 |
| Desktop low-end | 1 | 2 | 3 |
| Mobile high-end | 2 | 0 | 2 |
| Mobile low-end | 4 | 2 | 6 |
| **Total** | **11** | **9** | **20** |

**Perbaikan.** Tulis 30 sebagai target. Laporkan cara rekrutmen, cara menetapkan urutan yang benar-benar diterapkan, jumlah yang menjalani sesi jika log tersedia, alasan eksklusi dan penggantian R01, lalu jumlah akhir. Klaim pengacakan perlu catatan alokasi yang mendukung. Terapkan standar serupa untuk klaim jaringan, jeda, dan reset antarsesi. Strata Krisna masih perlu konfirmasi di audit. Karena sampel tidak seimbang per strata, jangan menyimpulkan efek perangkat atau carryover dari tabel tersebut. Pola Perspicuity menurut urutan cukup disebut petunjuk yang layak diteliti. [Prosedur dan hasil Bab V](../apps/skripsi-exel/bab5.tex) · [Audit pasangan](../apps/skripsi-exel/audit_pasangan_ueq.md)

### P2. Jelaskan perbedaan antara protokol moderator dan pelaksanaan

Bab II baris 265 dan Bab V baris 264 menggambarkan moderator yang tidak memberi arahan cara. Bab III baris 60–65 sudah punya dasar yang lebih tepat karena membedakan pengingat netral dari bantuan. Catatan menunjukkan R01 A mendapat saran mengubah jumlah tamu dan R19 A serta R15 B menerima klarifikasi atau petunjuk terkait pengurutan. Instrumen juga menetapkan skenario TA-01 yang lebih spesifik daripada beberapa pelaksanaan. Misalnya, instrumen menetapkan Kaliurang untuk empat tamu, sedangkan catatan R01 A mencatat pencarian dari sepuluh menjadi dua tamu. Transkrip R19 juga menunjukkan kata kunci awal berbeda antara A dan B.

**Perbaikan.** Jelaskan prosedur ideal dan pelaksanaan aktual dalam paragraf terpisah. Dalam tabel ringkas TA-01–TA-05, tulis tujuan, kriteria selesai, kondisi awal yang menentukan, serta apa yang dicatat saat moderator membantu. Jika tugas diulang dengan isi atau urutan berubah, catat perubahan yang berpengaruh. Kelompokkan intervensi menjadi instruksi rutin, pengingat untuk berbicara, dan bantuan pemulihan. Jika status hasil terkadang belum bisa dipastikan, pertahankan label tersebut. Hindari menyebut perbedaan alur sebagai efek framework ketika kriteria atau bantuan berbeda. [Bab II](../apps/skripsi-exel/bab2.tex) · [Bab III](../apps/skripsi-exel/bab3.tex) · [Instrumen UX](skripsi/03-05-02-instrumen-evaluasi-ux.md) · [Audit Think Aloud](audit-kesiapan-think-aloud.md)

### P3. Lengkapi jejak bukti Think Aloud dan konsisten soal dampak

Bab V baris 483–493 menjanjikan matriks yang memuat tugas, kategori, bukti, frekuensi, dan dampak. Tabel 5.20 sudah memuat enam kategori dan jumlah, dengan contoh bukti yang masih umum dan tanpa kolom dampak. Audit punya 95 penanda verifikasi pada 200 baris tugas. Sebagian penanda hanya menyangkut satu aspek, sehingga 95 tidak boleh diartikan sebagai jumlah seluruh tugas yang tidak bisa dinilai. Status sampel aktif juga tidak membuktikan semua 40 segmen sesi sudah diverifikasi dari layar.

**Perbaikan.** Pertahankan grafik frekuensi. Tambahkan matriks ringkas atau lampiran yang menautkan kode responden, prototipe, tugas, timestamp, jenis bukti, bantuan, hasil, kode hambatan, dan dampak. Beri contoh satu episode per pola penting. Laporkan cakupan yang benar-benar diperiksa dari rekaman dan penilaian yang masih tertunda. Jika dampak belum lengkap, buat ruang keputusan *belum bisa dinilai* atau sesuaikan kalimat metode tentang hasil yang dilaporkan. Jika menambahkan tingkat keberhasilan, pakai penyebut tugas yang dapat dinilai dan tampilkan keberhasilan dengan bantuan secara terpisah. Untuk RM3, frekuensi terdokumentasi dengan jejak bukti sudah relevan tanpa memaksakan persentase atau uji signifikansi.

**Cek spesifik yang bisa mengubah angka.** Pemetaan R14 untuk keraguan tentang filter muncul di catatan A dan transkrip B. Sebelum menganggap dua episode terpisah, cocokkan keduanya dengan video sumber dan label penelitian. Lakukan pengecekan serupa untuk pertanyaan status simpan yang belum pasti atribusi dan prototipenya. Di DOCX Sandhika, tanggal dan keterangan rekaman gabungan juga masih berasal dari template lama. [Metode dan hasil Think Aloud Bab V](../apps/skripsi-exel/bab5.tex) · [Jejak bukti revisi Subbab 5.7](audit-kesiapan-think-aloud.md)

### P4. Samakan sumber metrik dan jelaskan skrip eksternal Lighthouse

Bab V baris 218, 415, dan 452–456 mencampur *bundle size* artefak build dan pengukuran Chrome DevTools dengan angka yang pada baris 717 sebenarnya diambil dari `resource-summary` Lighthouse. Laporan utama menampilkan rerata transfer JavaScript 42.222,45 byte pada Vue.js dan 33.620,30 byte pada Svelte, selisih 8.602,15 byte atau 20,37%. Angka ini terulang dari 40 laporan mentah.

Audit jaringan mencatat permintaan skrip pihak ketiga pada kedua prototipe. Salah satu skrip tambahan tercatat pada 20 run Svelte dan 19 run Vue.js. Pada **blok 8**, Vue.js mencatat 11 permintaan, sedangkan Svelte 13. Pemeriksaan tambahan yang mengeluarkan **satu blok utuh** ini memberi rerata 13 permintaan pada keduanya dan selisih transfer JavaScript sekitar 9.087 byte. Jumlah transfer skrip dari origin frontend sendiri pada laporan utama adalah sekitar 32.976 byte untuk Vue.js dan 23.873 byte untuk Svelte. Pemeriksaan tambahan tersebut membantu menjelaskan asal selisih, tanpa mengubah sampel utama.

**Perbaikan.** Gunakan istilah **ukuran transfer JavaScript melalui jaringan** di RM1, metode, tabel alat, dan kesimpulan. Sebut audit dan field yang dipakai. Jika ingin membahas *bundle size*, sertakan ukuran artefak build historis dengan satuan dan status kompresi. Jelaskan cakupan skrip pihak ketiga pada konfigurasi yang diukur, termasuk variasi permintaan yang teramati. Jangan mengaitkan seluruh selisih dengan mekanisme compiler tanpa pengukuran terisolasi. Jangan menghapus blok 8 dari hasil utama hanya karena jumlah permintaannya berbeda. [Metode dan hasil transfer Bab V](../apps/skripsi-exel/bab5.tex) · [Notebook](../apps/pengujian_python/analisis_pengujian.ipynb) · [Manifest Lighthouse](../artifacts/lighthouse/paired/manifest.json)

### P5. Selaraskan metadata build dan prosedur statistik dengan artefak

- **Versi Chrome.** Bab V baris 128 mencantumkan Chrome 151.0.7922.138. Ke-40 laporan utama memuat `HeadlessChrome/155.0.0.0` di `environment.hostUserAgent`, Lighthouse 12.6.1, simulasi throttling, dan viewport 1350 × 940. Manifest berisi 20 pasangan dengan 10 blok Vue.js dulu dan 10 Svelte dulu. Rentang `fetchTime` tercatat 13 Oktober 2026 pada 14:19–14:44 UTC. Gunakan metadata batch utama dan jangan menyamakan riwayatnya dengan cek lokal revisi `8a72f64` dari Bab V baris 100. Jika versi browser lengkap atau commit historis tidak tersedia, nyatakan batas pelacakannya. [Bab IV, Versi Pustaka](../apps/skripsi-exel/bab4.tex) · [Bab V, Lingkungan Pengujian](../apps/skripsi-exel/bab5.tex) · [Manifest](../artifacts/lighthouse/paired/manifest.json)
- **Uji utama Lighthouse.** Narasi notebook di sel pengantar analisis menyebut pergantian ke permutasi jika distribusi tidak mendekati normal. Fungsi aktual menjalankan uji *t* untuk semua selisih yang bervariasi, dengan pembalikan tanda sebagai sensitivitas. Bab V baris 399–409 sebagian besar sudah mencerminkan cara aktual. Selaraskan narasi notebook dan istilah di laporan. Tulis bahwa FCP dan Speed Index punya diagnostik yang perlu perhatian, serta jelaskan bahwa TBT dan CLS dilaporkan secara deskriptif karena selisih konstan. [Notebook](../apps/pengujian_python/analisis_pengujian.ipynb) · [Tabel inferensial Lighthouse](../artifacts/lighthouse/paired/inferential.csv)
- **Pemilihan skala UEQ.** Pertahankan keenam skala sebagai hasil utama dan tiga uji pragmatis sebagai eksploratif. Bab V sudah transparan bahwa skala dipilih setelah penelaahan awal. Selaraskan klaim penskoran di baris 368 dengan proses sebenarnya. Analisis terbaru memakai Python, sehingga sebut lembar resmi hanya jika memang digunakan sebagai pembanding dan ada jejak verifikasinya. Jelaskan bahwa 11 respons dengan penanda QC tetap masuk dan mengapa tidak ada eksklusi otomatis dari heuristik. [Bab V, Metode UEQ](../apps/skripsi-exel/bab5.tex) · [Modul penskoran](../apps/pengujian_python/analisis_ueq.py)
- **Bukti yang bisa dijalankan ulang.** Manifest sudah dapat ditelusuri ke 40 report. CSV Lighthouse di folder data notebook masih hanya berisi header, sedangkan notebook memakai JSON utama. Tentukan satu jalur reproduksi yang jelas, simpan versi data dan kode analisis, serta tautkan catatan eksekusi yang dipakai di Bab V. Untuk pengujian kesetaraan historis, bedakan rancangan kasus uji, tes yang benar-benar dijalankan sebelum data diambil, dan pemeriksaan ulang. [README analisis](../apps/pengujian_python/README.md) · [CSV Lighthouse](../apps/pengujian_python/data/lighthouse_runs.csv) · [Bab V, Validasi](../apps/skripsi-exel/bab5.tex)

### P6. Lengkapi bagian awal dan bukti lampiran

PDF aktif beralih dari sampul ke daftar isi. Template lokal memuat halaman persetujuan atau pengesahan menurut tahap, pernyataan orisinalitas, prakata, abstrak Indonesia, abstract Inggris, serta daftar lampiran bila dipakai. Lengkapi sesuai tahap pengumpulan. Abstrak cukup memuat konteks, desain, dua ukuran sampel yang berbeda (20 blok dan 20 pasangan UEQ), temuan utama, serta batas interpretasi. Masukkan instrumen, kriteria tugas, matriks pengodean tanpa nama, dan petunjuk reproduksi sebagai lampiran yang dirujuk. Jelaskan bagaimana persetujuan perekaman dan pengelolaan data dilakukan sesuai prosedur aktual. Gunakan kode responden pada naskah dan materi yang dibagikan. [PDF skripsi aktif](../apps/skripsi-exel/skripsi.pdf) · [Template lokal](Template-Skripsi-v3.0.pdf) · [Dokumen utama LaTeX](../apps/skripsi-exel/skripsi.tex)

## 3. Isi yang perlu diringkas, dipindah, atau dipertahankan

| Bagian | Keputusan | Alasannya |
| --- | --- | --- |
| **Bab I, angka bisnis Airbnb dan deskripsi platform** | **Ringkas.** Pertahankan satu ilustrasi relevansi dan satu penjelasan pola pencarian. | Rincian volume per kuartal, konversi tamu, dan pengulangan narasi Airbnb tidak digunakan untuk menjawab RM1–RM4. Yang penting adalah dasar pemilihan katalog visual dan tugasnya. |
| **Bab I, kesenjangan penelitian** | **Pertegas.** Bedakan pemuatan awal katalog dan alur UX. | Paragraf baris 18 menyebut fitur interaktif sebagai bagian workload yang berpotensi terbaca sebagai pengukuran performa setiap interaksi. Bab V mengukur hanya route utama untuk Lighthouse. |
| **Bab II, teori dan gambar ilustrasi** | **Pertahankan yang dipakai saat interpretasi.** Ringkas ilustrasi UEQ yang berulang dan contoh tangkapan layar Lighthouse. | Struktur instrumen, definisi metrik, rantai bukti Think Aloud, CI, dan Holm diperlukan. Teori SUS, benchmark UEQ, dan angka minimum universal tidak diperlukan jika tanpa hasil di Bab V. Periksa juga rujukan 2017 tentang jumlah responden terhadap aturan kemutakhiran repo dan sumber yang benar-benar mendukung klaim. |
| **Bab III, rancangan umum dan kalender** | **Pertahankan rancangan.** Rapikan kronologi dan diagram alir. | Diagram sekarang menempatkan “pengumpulan data” sebelum pengembangan. Jika maksudnya data katalog, beri nama spesifik. Masukkan pengumpulan data peserta, audit, dan analisis eksploratif UEQ pada tahapan yang benar. |
| **Bab IV, kebutuhan dan diagram utama** | **Pertahankan.** Isi utamanya ialah fitur setara, arsitektur frontend–API bersama, alur tugas, UI yang diuji, dan kaitan kebutuhan dengan uji. | Artefak ini mendukung validitas desain meski judul artefaknya tidak disebut langsung di rumusan masalah. Permintaan dosen mengenai use case, sequence, ERD, dan class diagram dapat dipenuhi dengan memilih gambaran yang paling informatif. |
| **Bab IV, rincian implementasi** | **Pindahkan rincian ke lampiran atau repo.** | ERD seluruh atribut, klasifikasi semua DTO, kontrak endpoint lengkap, pseudocode backend, beberapa cuplikan per fitur, dan tabel SDLC yang mengulang isi bab cukup dirujuk. Sisakan contoh yang menjelaskan perilaku UI, seperti filter/urutkan baru berlaku setelah submit, state wishlist saat kembali, dan load more dari kueri yang sama. Jangan menambah klaim tentang kompleksitas implementasi tanpa definisi dan pengukuran. |
| **Bab V, INP, React, dan skenario 10.000** | **Tetap sebagai dokumentasi teknis atau pembanding terpisah.** | RM1 menetapkan metrik Lighthouse yang dilaporkan pada katalog 36 properti. Kegagalan skrip INP dapat dicatat sebagai keterbatasan uji teknis. Gunakan contoh Playwright fungsional yang relevan untuk bukti kesetaraan. React dan skenario tambahan 10.000 properti tidak masuk kesimpulan utama. |
| **Bab V–VI, pembahasan dan simpulan** | **Ringkas pengulangan, tambah sintesis.** | Beri satu contoh kecocokan UEQ dan Think Aloud serta satu ketidakcocokan. Contoh yang bisa dicek adalah Sandhika, dengan Efficiency lebih tinggi pada B dan pencarian awal yang lebih lancar di B, serta perbedaan urutan dan bantuan. Tautkan saran perbaikan ke hambatan terdokumentasi. RM4 memerlukan pertimbangan praktis, bukan pemeringkatan. |

Sumber struktur. [Bab I](../apps/skripsi-exel/bab1.tex) · [Bab II](../apps/skripsi-exel/bab2.tex) · [Bab III](../apps/skripsi-exel/bab3.tex) · [Bab IV](../apps/skripsi-exel/bab4.tex) · [Bab V](../apps/skripsi-exel/bab5.tex) · [Bab VI](../apps/skripsi-exel/bab6.tex)

## 4. Urutan revisi yang disarankan

1. **Kunci versi data dan pelaksanaan aktual.** Sepakati alur sampel, strata, penetapan urutan, perbedaan instruksi, dan status verifikasi rekaman.
2. **Benahi Bab V.** Selaraskan sumber metrik Lighthouse, metadata batch, rancangan uji dan hasil uji. Tambahkan jejak pengodean Think Aloud serta batas cakupan. UEQ yang sudah sesuai CSV cukup dipertahankan sambil menyesuaikan narasi pelaksanaan.
3. **Selaraskan Bab I–III dengan Bab V.** Tegaskan latar belakang, batas workload, aturan moderasi, dan perbedaan rencana dengan realisasi.
4. **Padatkan Bab IV.** Pertahankan hubungan kebutuhan, fitur, tugas dan kesetaraan. Pindahkan rincian pendukung sambil menjaga rujukannya.
5. **Rapikan bagian awal, Bab VI, dan lampiran.** Seragamkan Vue.js, istilah prototipe A/B dan kelompok urutan A/B, format sitasi naratif, satuan, angka versi, dan rujukan silang. Periksa sumber yang tercantum satu per satu dan verifikasi PDF terakhir terhadap daftar isi dan template penerbitan yang dipakai.
