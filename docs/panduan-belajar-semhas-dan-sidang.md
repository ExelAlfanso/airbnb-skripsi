# Panduan Belajar Semhas dan Sidang Skripsi

Studi perbandingan Vue.js dan Svelte pada prototipe katalog properti. Gunakan naskah skripsi untuk menelusuri rumusan masalah di Bab I, prosedur dan kode Playwright di Bab III, pengembangan prototipe di Bab IV, hasil dan pembahasan di Bab V, serta kesimpulan di Bab VI. [Naskah skripsi](../apps/skripsi-exel/skripsi.pdf)

## 1. Urutan belajar

| Urutan | Pelajari | Target latihan |
| --- | --- | --- |
| 1 | Empat rumusan masalah dan kesimpulan | Jawab tiap rumusan masalah dalam dua kalimat dan tunjuk tabel pendukungnya. |
| 2 | Desain eksperimen dan prosedur UX | Jelaskan apa yang dikendalikan, cara membentuk pasangan, urutan 11–9, dan peran moderator. |
| 3 | Hasil Lighthouse, Playwright, UEQ, dan Think Aloud | Jelaskan pertanyaan yang dijawab tiap pengukuran. Baca satu baris tabel dan terangkan satuan, arah selisih, serta batas kesimpulannya. |
| 4 | Pengembangan prototipe dan pengujian kesetaraan | Telusuri satu fitur dari kebutuhan, antarmuka, kontrak API, hingga kasus uji. |
| 5 | Statistik dan demonstrasi | Telusuri satu pasangan Lighthouse, satu pasangan Playwright untuk satu fitur, dan satu pasangan UEQ dari data mentah sampai hasil. |

**Untuk semhas**, latih alur presentasi dari masalah → prototipe → metode → hasil → implikasi. Fokuskan waktu pada alasan penelitian, bukti per rumusan masalah, dan keterbatasan.

**Untuk sidang**, latih jawaban lanjutan tentang keputusan metodologis, bukti yang bisa ditunjukkan, serta perubahan desain yang akan dilakukan jika penelitian diulang. Siapkan satu diagram, satu contoh kode, satu pasangan data UEQ yang dianonimkan, dan satu contoh pengodean Think Aloud.

## 2. Empat rumusan masalah dan jawabannya

| RM | Pertanyaan inti | Jawaban yang perlu dikuasai |
| --- | --- | --- |
| 1 | Bagaimana performa komputasional dan efisiensi sumber daya kedua prototipe? | Pada pemuatan awal, uji FCP, LCP, dan Speed Index belum memberikan bukti perbedaan rerata. TBT dan CLS sama pada presisi pengukuran. Secara deskriptif, transfer JavaScript dan total transfer Svelte lebih rendah 20,37% dan 4,55%. |
| 2 | Bagaimana perbandingan pengalaman pengguna berdasarkan UEQ? | Rerata keenam skala positif pada kedua prototipe. Hasil uji eksploratif Efficiency, Perspicuity, dan Dependability belum memberikan bukti perbedaan rerata setelah koreksi Holm. |
| 3 | Hambatan UX apa yang ditemukan melalui Think Aloud? | Enam jenis hambatan terdokumentasi. Pencarian atau filter tanpa hasil muncul paling sering, pada 9 responden di Vue.js dan 10 di Svelte. Perbaikan yang relevan meliputi kejelasan kriteria aktif, reset filter, dan umpan balik status simpan. |
| 4 | Bagaimana hasilnya membantu pemilihan framework? | Jika ukuran transfer menjadi prioritas, hasil deskriptif memberi alasan mempertimbangkan Svelte. Pada enam skenario Playwright, median selisih berpasangan waktu respons Vue.js − Svelte paling besar 1,25 ms secara absolut. Temuan UX memberi arah perbaikan antarmuka untuk kedua implementasi. |

**Latihan pembuka 45–60 detik.** Jelaskan mengapa katalog visual dengan pencarian dan filter menjadi konteks studi. Terangkan bahwa dua frontend memakai data, aset, alur, dan kontrak API yang sebanding. Lighthouse mengukur pemuatan awal, Playwright mengukur respons enam fitur, UEQ merangkum persepsi setelah tugas, dan Think Aloud mendokumentasikan hambatan saat tugas berlangsung. Tutup dengan tiga temuan yang bisa diingat. Transfer JavaScript Svelte 20,37% lebih rendah, median selisih waktu respons per fitur maksimal 1,25 ms pada konfigurasi yang diuji, dan hasil kosong merupakan hambatan yang paling sering terdokumentasi.

### Jawaban lisan dengan alasan konkret

**RM 1 · Performa komputasional.** Selama pemuatan awal, rerata FCP sedikit lebih rendah pada Vue.js, sedangkan LCP dan Speed Index sedikit lebih rendah pada Svelte. Ketiga CI 95% mencakup nol. Perbedaan paling jelas secara deskriptif ada pada volume transfer. JavaScript menyumbang sekitar 8,6 KB dari selisih total yang juga sekitar 8,6 KB. Pemuatan halaman juga melibatkan gambar, respons API, dan rendering peramban. Karena itu, volume transfer yang lebih kecil bisa muncul bersama waktu pemuatan yang berdekatan. Tunjukkan Tabel 5.13 dan Tabel 5.16.

**RM 2 · Persepsi pengguna.** Kedua prototipe dinilai positif pada keenam skala, dengan *Perspicuity* tertinggi dan *Novelty* terendah. Pada *Efficiency*, *Perspicuity*, dan *Dependability*, ketiga CI selisih mencakup nol dan seluruh nilai *p* Holm melebihi 0,05. Peserta memakai kontrol dan langkah tugas yang setara. Di kedua kelompok urutan, *Perspicuity* cenderung lebih tinggi pada prototipe yang dicoba kedua. Satu catatan sesi menyebut tugas kedua terasa lebih mudah setelah peserta mengenal alurnya. Ini memberi petunjuk kemungkinan efek belajar. Besarnya belum diuji secara terpisah. Tunjukkan Tabel 5.18 hingga Tabel 5.20.

**RM 3 · Hambatan saat tugas.** Pencarian atau filter tanpa hasil paling sering terdokumentasi, pada 9 responden di Vue.js dan 10 di Svelte. Kombinasi kriteria yang tidak cocok dengan isi katalog dapat menghasilkan daftar kosong. Catatan menunjukkan peserta mencoba mengganti kata kunci atau melonggarkan kriteria. Ada juga peserta Svelte yang perlu diarahkan menekan **Cari Properti** kembali dan peserta Vue.js yang memeriksa status simpan. Penyebab tiap hasil kosong masih perlu ditelusuri dari kriteria dan keadaan sistem saat kejadian. Tunjukkan Tabel 5.21 dan Gambar 5.6.

**RM 4 · Pemilihan framework.** Untuk katalog yang diuji, Svelte layak dipertimbangkan jika prioritasnya mengurangi byte pada pemuatan awal. Bukti pembeda untuk waktu pemuatan dan respons per fitur masih terbatas. Contohnya, Playwright mencatat median sekitar 45 ms hingga judul detail tampil dan median INP lab 16 ms. Kedua angka menjawab tahap berbeda dalam interaksi. Think Aloud juga menangkap usaha mencari kontrol atau mengulang pencarian, yang berada di luar waktu Playwright setelah klik. Temuan itu mendukung perbaikan filter dan umpan balik pada kedua implementasi. Tunjukkan Tabel 5.17 dan Tabel 5.21.

[Kesimpulan Bab VI](../apps/skripsi-exel/bab6.tex) · [Hasil dan Pembahasan Bab V](../apps/skripsi-exel/bab5.tex)

## 3. Bab IV · Cara prototipe dikembangkan

- **Ruang lingkup.** Prototipe mencakup katalog, detail, pencarian, filter, sorting, pagination atau *load more*, dan wishlist sederhana. Airbnb menjadi rujukan pola interaksi katalog akomodasi. Reservasi dan pembayaran berada di luar ruang lingkup.
- **Kebutuhan dan kesetaraan.** Kebutuhan fungsional menjelaskan apa yang dapat dilakukan pengguna. Kriteria kesetaraan menjelaskan apa yang dibuat sebanding, misalnya data, hasil kueri, label kontrol, dan status kosong atau gagal. Hubungkan kriteria itu dengan RM 1–3 karena semuanya membandingkan dua implementasi pada kondisi yang sedapat mungkin sama.
- **Diagram.** Jelaskan satu contoh dengan empat sudut pandang. *Use case* menunjukkan tujuan pengguna. *Sequence diagram* menunjukkan aliran permintaan dari UI ke API sampai hasil kembali. ERD menunjukkan hubungan data yang disimpan. Diagram kelas konseptual menunjukkan tanggung jawab komponen dan layanan.
- **Arsitektur.** Frontend Vue 3 dan Svelte 5 mengakses API ElysiaJS yang sama. Gunakan contoh pencarian dan filter untuk menjelaskan parameter `GET /properties`, pemrosesan kueri, serta respons `data` dan `meta`. Wishlist adalah state lokal sesi, sehingga pilihan simpan dapat dibaca di daftar dan detail pada sesi yang sama.
- **Perbandingan kode.** Latih perbedaan `shallowRef` dan `computed` di Vue dengan `$state.raw` dan `$derived` di Svelte. Saat filter atau urutan berubah, daftar diminta ulang dari halaman 1. Saat *load more*, halaman berikutnya memakai kriteria yang sama dan hasilnya ditambahkan sampai `hasMore` bernilai salah.
- **Angka katalog.** Dataset utama berisi 36 properti. Frontend meminta 6 properti per halaman. Nilai bawaan API adalah 12 bila `limit` tidak dikirim. Di browser, pemeriksaan ulang menelusuri enam halaman hingga 36 ID unik dengan urutan yang sama.
- **Bukti pengujian.** Bab V mencatat pemeriksaan ulang dengan 10 tes unit/komponen Vue, 10 tes unit/komponen Svelte, dan 7 tes integrasi katalog API yang lulus. Playwright juga memeriksa hasil pencarian, urutan harga, reset filter, *load more*, dan status simpan setelah kembali dari detail. Kuasai langkah dan asersi satu kasus uji, misalnya harga terendah mengembalikan pengguna ke halaman 1 dengan harga urut naik.

**Dasar kebutuhan dan diagram di Bab I.** Tunjukkan paragraf yang dimulai dengan “Berdasarkan kesenjangan tersebut” pada Subbab 1.1. Paragraf itu menetapkan fitur dan perilaku yang setara serta desain, dataset, aset, struktur konten, dan backend yang sama. Bab IV menerjemahkannya menjadi perilaku yang dapat diuji dan kriteria kesetaraan, misalnya urutan hasil yang sama untuk kueri yang sama. Gunakan diagram arsitektur untuk menunjukkan backend bersama dan diagram sekuens untuk menelusuri apa yang terjadi saat filter dijalankan. Tabel 3.1 di Bab III memetakan tahap SDLC ke artefak pendukungnya. [Latar Belakang Bab I](../apps/skripsi-exel/bab1.tex#L24) · [Tabel 3.1](../apps/skripsi-exel/bab3.tex#L67)

**Apa bukti yang membuat kedua implementasi layak dibandingkan?** Jelaskan kontrol yang sama, beri contoh asersi atas hasil yang terlihat pengguna, lalu sebutkan cakupan pemeriksaannya. [Bab IV](../apps/skripsi-exel/bab4.tex) · [Bab V](../apps/skripsi-exel/bab5.tex)

## 4. Lighthouse · Apa yang diukur dan bagaimana membaca hasilnya

| Metrik | Arti ringkas |
| --- | --- |
| **FCP** | Waktu sampai konten pertama terlihat. |
| **LCP** | Waktu sampai elemen konten terbesar yang terlihat di viewport dirender. |
| **Speed Index** | Kecepatan konten visual mengisi viewport selama pemuatan. |
| **TBT** | Akumulasi bagian tugas *main thread* yang melebihi 50 ms dalam jendela pengukuran pemuatan. |
| **CLS** | Skor pergeseran tata letak yang tidak diharapkan. |
| **Transfer dan request** | Byte yang berpindah melalui jaringan dan jumlah permintaan yang tercatat. Transfer JavaScript pada build yang diukur mencakup skrip pihak ketiga yang tercatat. |

- **Unit pengujian.** Satu blok memuat satu *run* Vue.js dan satu *run* Svelte pada rute awal `/`. Ada 20 blok lengkap atau 40 laporan mentah. Dua urutan dijalankan bergantian, masing-masing 10 blok. Ini pengulangan teknis di satu konfigurasi laboratorium.
- **Cara menjaga kondisi.** Jelaskan *production build* lokal, dataset utama yang sama, Chrome headless 155, Lighthouse 12.6.1, viewport desktop 1350 × 940, simulasi jaringan, dan reset penyimpanan. Siapkan satu `pair_id` untuk menunjukkan cara menelusuri dua laporan yang berpasangan.
- **Cara membaca arah.** Selisih dihitung sebagai **Vue.js − Svelte**. Untuk metrik waktu, selisih negatif berarti Vue.js lebih cepat secara deskriptif. Selisih FCP sekitar −0,059 ms, LCP +0,345 ms, dan Speed Index +3,334 ms. CI 95% ketiganya mencakup nol dan nilai *p* Holm ketiganya 1,0000. TBT dan CLS memiliki selisih konstan sehingga disajikan secara deskriptif.
- **Efisiensi transfer.** Rerata JavaScript sekitar 42.222 byte pada Vue.js dan 33.620 byte pada Svelte. Jumlah permintaan sekitar 13 pada keduanya. Selisih byte menjadi pertimbangan efisiensi jaringan. Data yang tersedia belum mengisolasi kontribusi kompilasi framework terhadap selisih itu.
- **Jika ditanya performa fitur.** Tunjukkan pengujian Playwright sebagai analisis komputasional tambahan. Rumusan masalah pertama dijawab oleh metrik Lighthouse dan efisiensi sumber daya. Hasil Playwright mendukung pembahasan pemilihan framework pada rumusan masalah keempat.

[Hasil dan lingkungan pengujian di Bab V](../apps/skripsi-exel/bab5.tex) · [Manifest 20 blok](../artifacts/lighthouse/paired/manifest.json)

### Kalau ditanya kenapa transfer JavaScript Svelte lebih rendah

- **Mulai dari angka.** JavaScript Vue.js rata-rata 42.222,45 byte dan Svelte 33.620,30 byte. Selisih 8.602,15 byte dibagi transfer JavaScript Vue.js menghasilkan 20,37%. Selisih total 8.606,30 byte dibagi total transfer Vue.js sebesar 189.231,80 byte menghasilkan 4,55%. Jumlah permintaan keduanya sekitar 13.
- **Jelaskan mekanisme yang mungkin.** Svelte mengompilasi komponen menjadi kode pembaruan DOM yang spesifik dengan dukungan *runtime*. Vue.js mengompilasi templat menjadi fungsi render dan memakai *renderer* Virtual DOM saat dijalankan. Kode hasil kompilasi, *runtime*, dan dependensi membentuk ukuran JavaScript yang dikirim.
- **Batasi atribusi.** Lighthouse menghitung seluruh skrip yang tercatat pada pemuatan awal. Data agregat belum memisahkan kontribusi tiap komponen terhadap selisih sekitar 8,6 KB. Untuk menelusuri sumber selisih, gunakan ukuran transfer per berkas dan petakan berkas hasil *build* ke kode aplikasi, *runtime*, serta dependensinya.

[Dasar arsitektur di Bab II](../apps/skripsi-exel/bab2.tex) · [Pembahasan transfer di Bab V](../apps/skripsi-exel/bab5.tex#L975)

### Playwright · Respons enam fitur dan INP lab

**Desain.** Tabel 5.17 memakai hasil pengujian 13 Desember 2026. Ada 20 pasangan teknis per fitur, dengan satu observasi Vue.js dan satu Svelte dalam tiap pasangan. Urutan framework bergantian dan urutan fitur digeser per putaran. Totalnya 240 observasi. Kedua prototipe memakai build produksi lokal, API yang sama, katalog 36 properti, Chrome headless 159.0.8154.59, viewport 1350 × 940, dan konteks peramban baru per observasi. CPU dan jaringan berjalan tanpa simulasi throttling. Permintaan sumber daya eksternal diblokir.

**Dua ukuran yang perlu dibedakan.** INP lab menangkap respons hingga frame berikutnya untuk aksi penunjuk yang diotomasi. Waktu klik hingga kondisi akhir dilacak dari timestamp klik sampai frame ketika skrip mendeteksi DOM yang sesuai. Pada buka detail, median INP lab 16 ms pada kedua prototipe, sedangkan judul detail terdeteksi sekitar 45 ms setelah klik. Pengukuran DOM mengikuti selesainya pembaruan yang diharapkan, termasuk menunggu API jika diperlukan. [Bab II](../apps/skripsi-exel/bab2.tex)

| Fitur | Kondisi akhir | Median waktu klik → UI Vue.js / Svelte | Median selisih berpasangan Vue.js − Svelte | Median INP lab Vue.js / Svelte |
| --- | --- | ---: | ---: | ---: |
| Pencarian | Total 11 hasil untuk `Canggu` dan urutan enam kartu awal sesuai API | 26,95 / 26,80 ms | +0,75 ms | 16 / 16 ms |
| Filter lanjutan | Total 13 hasil untuk tamu minimum enam dan urutan enam kartu awal sesuai API | 25,45 / 24,50 ms | +1,25 ms | 16 / 16 ms |
| Pengurutan | Kartu pada halaman pertama sesuai urutan harga menaik | 25,95 / 26,75 ms | −0,95 ms | 16 / 16 ms |
| *Load more* | Enam kartu halaman kedua ditambahkan dengan urutan sesuai API | 26,80 / 26,20 ms | +1,10 ms | 16 / 16 ms |
| Buka detail | Judul properti yang dipilih tampil | 45,10 / 45,60 ms | −0,10 ms | 16 / 16 ms |
| Simpan wishlist | Status tombol berubah menjadi `aria-pressed="true"` | 3,90 / 3,55 ms | +0,30 ms | <16 / <16 ms |

**Latihan baca kode di Subbab 3.2.** Buka `feature.spec.ts` dan telusuri satu pencarian.

1. `catalog()` meminta hasil dari API lokal sebagai acuan. `prepare()` mengisi kata kunci sebelum timer dimulai.
2. Perulangan memasangkan Vue.js dan Svelte untuk fitur dan nomor putaran yang sama. `measure()` membuka konteks browser baru, memeriksa katalog awal, lalu menjalankan klik.
3. `armMeasurement()` memasang `PerformanceObserver` dan mengaitkan entri Event Timing dengan aksi klik yang sedang diukur. Untuk klik → UI, `requestAnimationFrame()` memeriksa `uiMatches()` sampai jumlah hasil dan urutan kartu cocok. Hasil serta metadata disimpan ke JSON.

**Jawaban singkat untuk penguji.**

- **“Kalau wishlist <16 ms, angka pastinya berapa?”** Chrome melaporkannya di bawah ambang Event Timing. Seluruh 20 observasi wishlist per framework ada di bawah ambang, sehingga median juga ditulis <16 ms.
- **“Apakah selisih 1,25 ms signifikan?”** Ini selisih deskriptif terbesar secara absolut pada run yang dilaporkan. Playwright diringkas dengan median, IQR, dan median selisih per pasangan. Studi ini tidak menjalankan uji hipotesis untuk hasil Playwright.
- **“Apakah jendela lain bikin hasil berubah?”** Aktivitas latar dapat menambah variasi pada pengujian lokal. Dari run yang berbeda, penyebab perubahan belum bisa dipastikan. Jelaskan kondisi mesin, kendali yang dipakai, serta pembatasan klaim pada konfigurasi penelitian.
- **“Kalau Think Aloud menunjukkan pengguna bingung, kenapa hasil Playwright tetap cepat?”** Playwright sudah tahu kontrol yang harus dipakai dan timer mulai saat klik. Think Aloud juga menangkap usaha sebelum klik, misalnya mencari tombol, memilih kriteria, atau meminta bantuan.

[Prosedur dan kode di Bab III](../apps/skripsi-exel/bab3.tex#L60) · [Skrip Playwright](../tests/performance/inp/feature.spec.ts) · [Data run yang dilaporkan](../artifacts/inp/feature-results.json) · [Tabel dan pembahasan di Bab V](../apps/skripsi-exel/bab5.tex#L787)

## 5. UEQ · Responden, skala, dan hasil

**Desain dan urutan.** Ada 20 responden, masing-masing mencoba kedua prototipe dan mengisi UEQ setelah rangkaian tugas tiap prototipe. Ada 40 isian atau 20 pasangan. Prototipe A adalah Vue.js dan B adalah Svelte. Kelompok urutan A berisi 11 responden dengan A → B, sedangkan kelompok urutan B berisi 9 responden dengan B → A. Dua urutan membantu mengurangi pengaruh familiaritas dari sesi pertama. Distribusi urutan antarkelas perangkat masih terbatas sehingga hasil per strata dibaca secara deskriptif.

**Siapkan dua jawaban terpisah untuk 11–9.** Alasan menggunakan dua urutan adalah mengurangi efek urutan. Alasan tiap orang mendapat urutan tertentu harus mengikuti cara alokasi yang benar-benar diterapkan. Pastikan bisa menjelaskan cara penetapan urutan dan penggantian responden dari catatan pelaksanaan. Klaim pengacakan memerlukan dasar bahwa prosedur acak memang dijalankan.

**Kenapa 20 responden?** Kuasai kriteria penyaringan, jumlah pasangan yang benar-benar memenuhi syarat, dan arti CI yang masih lebar. Siapkan penjelasan berdasarkan rencana dan pelaksanaan rekrutmen jika penguji menanyakan dasar penetapan target 20. Jumlah pasangan yang tersedia menentukan cakupan analisis dan ketepatan estimasi.

| Skala UEQ | Yang diukur | Rerata deskriptif lebih tinggi |
| --- | --- | --- |
| Attractiveness | Kesan umum terhadap produk | Vue.js |
| Perspicuity | Kemudahan memahami dan mempelajari antarmuka | Vue.js |
| Efficiency | Usaha yang diperlukan untuk menjalankan tugas | Svelte |
| Dependability | Rasa kendali dan kemampuan memprediksi respons sistem | Vue.js |
| Stimulation | Seberapa menarik dan memotivasi pengalaman | Vue.js |
| Novelty | Kesan kebaruan atau kreativitas | Svelte |

**Kenapa memilih UEQ?** UEQ memberikan profil enam skala dan cocok untuk membahas kualitas pragmatis serta hedonis. Studi menggunakan instrumen lengkap 26 butir dan melaporkan enam skor skala. SUS menghasilkan satu skor kegunaan dengan sistem penskorannya sendiri. Latih mengubah satu respons mentah 1–7 ke skala −3 sampai +3 sesuai arah butir, lalu menghitung rerata skor skala per sesi.

**Kenapa hanya tiga skala diuji?** Tiga skala mewakili kualitas pragmatis yang dekat dengan tugas. Pengulangan pencarian memberi konteks untuk *Efficiency*, kejelasan filter dan kontrol untuk *Perspicuity*, serta kepastian status simpan untuk *Dependability*. Pilihan skala berkembang setelah melihat data deskriptif dan transkrip, sehingga ketiga uji dilaporkan sebagai eksploratif. Bab V menggunakan Forrer et al. (2025) sebagai contoh analisis beberapa skala. Studi tersebut memakai instrumen adaptasi, sedangkan skripsi ini mengambil data dengan instrumen lengkap.

| Skala yang diuji | Mean Vue.js − Svelte | CI 95% | *p* Holm |
| --- | ---: | --- | ---: |
| Efficiency | −0,088 | −0,512 hingga 0,337 | 0,9846 |
| Perspicuity | +0,113 | −0,224 hingga 0,449 | 0,9846 |
| Dependability | +0,163 | −0,120 hingga 0,445 | 0,7289 |

UEQ yang lebih tinggi berarti persepsi lebih positif. Selisih negatif mengarah ke Svelte dan positif ke Vue.js. Pada contoh Dependability, arah sampelnya ke Vue.js. CI masih mencakup nilai di kedua sisi nol sehingga data belum memberikan bukti perbedaan rerata. Klaim setara memerlukan desain analisis yang sesuai, termasuk ambang kesetaraan yang bermakna.

[Audit 20 pasangan aktif dan pemetaan sesi](../apps/skripsi-exel/audit_pasangan_ueq.md) · [Bab V](../apps/skripsi-exel/bab5.tex)

## 6. Statistik · Pertanyaan yang paling mungkin muncul

| Pertanyaan | Pokok jawaban |
| --- | --- |
| Kenapa uji *t* berpasangan dua arah? | Dua nilai berasal dari orang yang sama untuk UEQ atau blok yang sama untuk Lighthouse. Uji bekerja pada selisih setiap pasangan. Uji dua arah mempertimbangkan kemungkinan perbedaan ke kedua arah. |
| Apa yang diperiksa sebelum uji? | Periksa kelengkapan pasangan, bentuk distribusi selisih, pencilan, dan kemandirian antarunit sesuai desain. Baca *Q–Q plot* bersama diagnostik Shapiro–Wilk yang dilaporkan untuk Lighthouse. |
| Apa fungsi koreksi Holm? | Mengendalikan risiko sekurang-kurangnya satu positif palsu dalam satu keluarga hipotesis. Keluarga UEQ berisi tiga uji. Keluarga Lighthouse berisi lima metrik, dengan nilai 1 sebagai masukan koreksi untuk TBT dan CLS yang berselisih konstan. Tabel hasil tetap melaporkan keduanya secara deskriptif. |
| Apa beda *p-value*, CI, dan ukuran efek? | *p-value* merangkum seberapa ekstrem hasil uji relatif terhadap hipotesis nol dan asumsi uji. CI menunjukkan rentang ketidakpastian estimasi. Selisih dalam satuan asli membantu menilai relevansi praktis. Cohen `d_z` menstandarkan selisih Lighthouse dengan simpangan baku selisih. |
| Kenapa ada *bootstrap* dan pembalikan tanda? | Lighthouse memakai *bootstrap* pasangan untuk menghitung CI mean selisih. Pembalikan tanda menjadi pemeriksaan sensitivitas terhadap keputusan uji utama. Untuk UEQ, CI yang dilaporkan adalah CI *t* 95% tiap skala. |
| Kalau *p* besar, apa kesimpulannya? | Bukti dari konfigurasi dan ukuran sampel ini belum cukup untuk menyatakan ada perbedaan rerata. Baca arah, besar selisih, dan CI sebelum menjelaskan implikasinya. |
| Kenapa median selisih Playwright beda dari hasil mengurangkan dua median framework? | Selisih dihitung dulu dalam setiap pasangan, lalu diambil mediannya. Untuk filter, 25,45 − 24,50 = 0,95 ms adalah selisih dua median. Median dari 20 selisih berpasangan adalah +1,25 ms. |

[Brief perhitungan statistik](brief-perhitungan-pengujian-statistik.md) · [Panduan pengujian UEQ](panduan-uji-statistik-ueq.md)

## 7. Think Aloud · Dari catatan ke grafik

1. Hafalkan urutan tugas TA-01 sampai TA-05, mulai dari pencarian lokasi dan tamu, lalu filter lanjutan, pengurutan harga terendah, detail dan simpan, hingga *load more* ketika kondisi tugas terpenuhi.
2. Latih membaca satu baris catatan. Tunjukkan waktu, ucapan responden, tindakan di layar, arahan moderator, kode hambatan, serta dampak dan hasil tugas jika buktinya cukup. Gunakan rekaman untuk memeriksa tindakan tanpa ucapan atau hasil tugas yang belum jelas.
3. Jelaskan kapan tugas **selesai dengan bantuan**. Membacakan tujuan dan memberi pengingat netral untuk berpikir keras berbeda cakupannya dari menunjukkan tombol, memberi kata kunci, atau menyarankan pengurangan kriteria. Arahan langsung yang membantu responden memenuhi tujuan dicatat sebagai bantuan. Bantuan yang kerap diberikan membuat temuan mencerminkan sesi yang dimoderasi.
4. Bedakan **kode**, **dampak**, dan **status tugas**. Kode menamai masalah, misalnya hasil kosong. Dampaknya minor jika responden hanya ragu, mayor jika kesulitannya berarti tetapi dapat dipulihkan, dan kritis bila hambatan menghalangi penyelesaian. Status mencatat apa yang akhirnya terjadi. Bila buktinya belum memadai, pertahankan status belum dapat dinilai.
5. Jelaskan apa yang dihitung grafik. Bab V menggunakan 40 catatan sesi dan 200 baris tugas. Setiap orang dihitung maksimal sekali per jenis hambatan pada tiap prototipe. Responden yang mengalami dua jenis hambatan bisa muncul pada dua kategori. Angka nol berarti belum ada kasus yang memenuhi kriteria dalam sumber yang ditinjau.

| Jenis hambatan terdokumentasi | Vue.js | Svelte |
| --- | ---: | ---: |
| Pencarian atau filter tanpa hasil | 9 | 10 |
| Kesulitan mengisi harga | 2 | 1 |
| Bingung menerapkan atau mereset filter | 2 | 2 |
| Sulit mengenali kontrol pengurutan | 2 | 3 |
| Ragu tentang fungsi atau status Simpan | 5 | 0 |
| Gagal memuat hasil dan harus mencoba lagi | 0 | 1 |

**Latihan contoh.** Di sesi A, R01 memperoleh hasil setelah moderator menyarankan pengurangan jumlah tamu. Jelaskan bukti hasil kosong, proses pemulihan, dan bantuan moderator. Di sesi B, R09 memakai **Coba lagi** setelah gagal memuat hasil. Jelaskan mengapa kasus ini punya kode berbeda. Contoh tersebut memberi konteks untuk memaknai alur tugas. Keputusan signifikansi UEQ tetap berasal dari perbandingan skor berpasangan.

[Catatan sesi](think-aloud-catatan/) · [Transkrip pendamping](transkrip/) · [Rekap Bab V](../apps/skripsi-exel/bab5.tex)

## 8. Pertanyaan penutup yang perlu dilatih

- **“Apa kontribusi penelitian ini dibanding studi terdahulu?”** Pilih dua penelitian di Bab II. Jelaskan apa yang mereka ukur, lalu tunjukkan bagaimana penelitian ini menggabungkan pemuatan awal, respons enam fitur, penilaian setelah tugas, dan observasi hambatan pada dua implementasi katalog yang sebanding.
- **“Kenapa pola Perspicuity berubah menurut urutan?”** Di kedua kelompok, rerata deskriptif Perspicuity cenderung lebih tinggi pada prototipe yang dicoba kedua. Ini petunjuk yang konsisten dengan familiaritas, dengan keterbatasan ukuran kelompok dan pembagian perangkat.
- **“Apakah kasus tanpa hasil membuktikan framework bermasalah?”** Telusuri kata kunci, kombinasi kriteria, isi katalog, dan keadaan aplikasi. Pisahkan hasil kosong yang sah dari kegagalan sistem memuat hasil. Rekomendasi UI bisa tetap relevan, misalnya menampilkan filter aktif dan cara melonggarkannya.
- **“Kalau diulang, apa yang diperbaiki?”** Pilih satu dari tiga saran di bawah, sebutkan temuan atau keterbatasan yang melandasinya, lalu jelaskan cara menguji perbaikannya.

### Kalau ditanya apakah 36 dan 10.000 properti hasilnya sama

**Jawaban singkat.** Di halaman awal, browser mengambil dan menampilkan **enam kartu** pada kedua ukuran katalog karena pagination. Yang berubah adalah jumlah properti yang tersedia bagi API. Waktu muatnya juga bisa berubah. Pada uji lokal, rerata LCP Vue.js naik dari **614 ke 671 ms**, sedangkan Svelte dari **551 ke 674 ms**. Kenaikan ini bersifat deskriptif. Uji perubahan selisih Vue.js–Svelte belum memberikan bukti bahwa ukuran katalog mengubah selisih performa setelah koreksi Holm.

- **“Kenapa FCP signifikan pada 10.000?”** Pada 10.000 properti, FCP Vue.js rata-rata **48,56 ms lebih cepat** (*p* Holm < 0,0001). FCP juga sudah berbeda pada kontrol 36 properti di eksperimen lokal yang sama. Uji langsung terhadap perubahan selisih FCP menghasilkan *p* Holm **0,7644**, sehingga temuan ini belum menunjukkan bahwa kenaikan jumlah data memperbesar selisih FCP.
- **“Apa kesimpulannya untuk Core Web Vitals?”** Pada 10.000 properti, LCP belum menunjukkan bukti perbedaan dan CLS sama pada presisi pengukuran. INP memerlukan skenario interaksi. FCP dan Speed Index adalah metrik Lighthouse di luar Core Web Vitals.
- **“Apa yang dicakup pengujian ini?”** Uji tambahan menggunakan 20 blok lokal dengan build yang sama untuk kedua ukuran katalog dan foto eksternal diblokir. Hasilnya berlaku untuk pemuatan awal. Dampak ukuran katalog pada pencarian, filter, pengurutan, atau *load more* perlu diukur saat aksi tersebut dijalankan. Kesimpulan skripsi tentang 20 blok pengujian awal tetap mengacu pada data awalnya.

[Hasil uji lokal 36 vs. 10.000](hasil-uji-lighthouse-katalog-36-dan-10k-lokal.md) · [Catatan uji 10.000 pada deployment sebelumnya](skenario-tambahan-katalog-10k.md)

## 9. Saran Bab VI · Alasan, penerapan, dan cara menguji

### Saran 1 · Perjelas filter, penanganan hasil kosong, dan status simpan

- **Kenapa disarankan?** Pencarian atau filter tanpa hasil paling sering terdokumentasi, pada 9 responden di Vue.js dan 10 di Svelte. Catatan juga menunjukkan keraguan tentang kapan filter berlaku dan apakah properti berhasil disimpan. Lihat Tabel 5.21.
- **Apa yang diperbaiki?** Bedakan kriteria yang sedang diedit dari filter yang sudah diterapkan. Saat hasil kosong, tampilkan kriteria aktif dan beri cara untuk menghapus satu filter atau mereset semuanya. Setelah pengguna menekan tombol simpan, tampilkan perubahan status yang konsisten di kartu dan halaman detail.
- **Bagaimana menguji perbaikannya?** Gunakan tugas yang sebanding, misalnya sengaja mulai dari kombinasi filter tanpa hasil, lalu minta peserta menemukan hasil dan menyimpan satu properti. Catat apakah peserta bisa pulih dan mengenali status simpan tanpa arahan, berapa kali mereka mengulang tindakan, serta kapan bantuan dibutuhkan.

### Saran 2 · Perluas kondisi pengukuran pemuatan dan respons fitur

- **Kenapa disarankan?** Selisih respons Playwright paling besar 1,25 ms secara deskriptif pada konfigurasi desktop lokal dan katalog 36 properti. Setiap fitur memakai satu set masukan. Hasil tersebut memberi gambaran pada kondisi pengujian itu. Lihat Tabel 5.17.
- **Apa yang diperluas?** Tentukan beberapa kondisi perangkat dan jaringan, lalu jalankan Vue.js dan Svelte pada kondisi yang sama dalam tiap pasangan. Untuk pencarian atau filter, gunakan beberapa masukan dengan jumlah hasil yang berbeda, misalnya tanpa hasil, sedikit hasil, dan banyak hasil. Catat kriteria serta kondisi akhir yang diharapkan untuk setiap skenario.
- **Bagaimana mengujinya?** Pakai Lighthouse untuk pemuatan awal dan Playwright untuk interaksi. Catat waktu klik hingga hasil UI serta INP laboratorium secara terpisah. Ulangi tiap skenario secara berpasangan dan bandingkan hasil beserta variasinya untuk melihat apakah pola berubah ketika perangkat, jaringan, atau masukan berubah.

### Saran 3 · Perkuat rancangan evaluasi UX

- **Kenapa disarankan?** Uji eksploratif memakai 20 pasangan dan CI ketiga skala masih mencakup nol. Pada kedua kelompok urutan, skor *Perspicuity* cenderung lebih tinggi pada prototipe yang dicoba kedua. Catatan tindakan, ucapan, dan bantuan juga berbeda kelengkapannya. Lihat Tabel 5.19 dan Tabel 5.20.
- **Bagaimana merencanakan sampel?** Tetapkan lebih dulu selisih UEQ terkecil yang dianggap bermakna. Gunakan variasi selisih berpasangan dari studi awal sebagai masukan untuk merencanakan jumlah responden. Tetapkan pula skala utama sebelum mengambil data baru.
- **Bagaimana menangani urutan?** Pertahankan dua urutan A → B dan B → A. Catat aturan alokasinya dan upayakan pembagian yang seimbang. Jika jumlah peserta memadai, periksa apakah arah atau besar selisih skor berubah menurut urutan.
- **Bagaimana memperkuat bukti Think Aloud?** Rekam layar dan audio dengan persetujuan peserta, lalu catat waktu tindakan, ucapan, bantuan moderator, dan hasil tugas. Gunakan rekaman untuk memeriksa kejadian yang hanya terlihat di layar, seperti klik berulang atau perubahan status setelah tindakan.

[Saran Bab VI](../apps/skripsi-exel/bab6.tex) · [Hasil dan keterbatasan Bab V](../apps/skripsi-exel/bab5.tex)

## 10. Checklist sebelum presentasi

- [ ] Bisa menjawab empat rumusan masalah tanpa membaca naskah. Untuk tiap jawaban, sebutkan satu angka, satu alasan yang terkait dengan bukti, dan satu batas interpretasi.
- [ ] Gunakan PDF terbaru. Pastikan **Lembar Persetujuan** bertanda tangan ada di halaman ii dan cek versi artikel J-PTIIK jika dibutuhkan sebagai pendamping. [Skripsi](../apps/skripsi-exel/skripsi.pdf) · [Artikel J-PTIIK](../apps/skripsi-exel/jurnal-jptiik/main.pdf)
- [ ] Bisa membedakan **20 responden UEQ dan 40 isian**, **20 blok Lighthouse dan 40 laporan**, serta **20 pasangan Playwright per fitur dan 240 observasi**.
- [ ] Bisa menjelaskan alokasi urutan berdasarkan catatan dan menunjukkan satu contoh bantuan moderator.
- [ ] Bisa membaca satu CI yang mencakup nol, satu *p* Holm, serta satu selisih deskriptif dari tabel hasil.
- [ ] Bisa menelusuri satu temuan Think Aloud dari tugas, bukti, kode, sampai grafik.
- [ ] Siapkan PDF, diagram, kedua prototipe, notebook, dan data contoh yang sudah dianonimkan sebelum berbagi layar.
- [ ] Coba satu kali alur pencarian → filter → sorting → detail → simpan → kembali ke daftar pada kedua prototipe.
- [ ] Bisa menunjukkan `prepare()`, `armMeasurement()`, dan `uiMatches()`, serta menjelaskan satu contoh hasil Playwright dari JSON sampai Tabel 5.17.
- [ ] Latih membuka notebook dengan perintah di bawah dari root repo. Coba jalankan analisis sebelum hari H agar waktu sidang dapat dipakai untuk menjelaskan alur dan hasil.

```powershell
pnpm run jupyter:analysis
```

Di notebook, tunjukkan sumber laporan, ID pasangan, nilai mentah, pembentukan selisih, lalu tabel hasil. Perhitungan UEQ ada di modul tersendiri. Siapkan tabel dan grafik PDF sebagai cadangan jika lingkungan demo bermasalah. [Notebook](../apps/pengujian_python/analisis_pengujian.ipynb) · [Modul UEQ](../apps/pengujian_python/analisis_ueq.py) · [Petunjuk Jupyter](../apps/pengujian_python/README.md)

**Demo Playwright satu putaran.** Dari root repo, pakai nama keluaran khusus demo untuk menjaga JSON yang dipakai di laporan. Saat presentasi, gunakan hasil run lengkap di Tabel 5.17 sebagai acuan angka.

```powershell
$env:PERF_INP_PAIRS = '1'
$env:PERF_INP_OUTPUT = 'artifacts/inp/feature-demo.json'
try {
    pnpm perf:inp
} finally {
    Remove-Item Env:PERF_INP_PAIRS, Env:PERF_INP_OUTPUT
}
```

Setelah demo, buka `feature-demo.json` dan tunjukkan `pair`, `scenario`, `framework`, `clickToUiMs`, dan `inpStatus`. Satu putaran demonstrasi menghasilkan 12 observasi.
