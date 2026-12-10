# Skenario Tambahan: Katalog Sintetis 10.000 Properti

> **Status:** evaluasi teknis tambahan. Skenario ini bukan skenario utama penelitian dan hasilnya tidak menggantikan atau digabungkan dengan analisis utama pada katalog 36 properti.

## Tujuan dan batasan

Skenario ini memeriksa bagaimana prototipe Vue dan Svelte berjalan ketika API menyediakan 10.000 baris properti. Pemeriksaan memakai Lighthouse pada halaman katalog awal dan mengulang prosedur perhitungan yang sama dengan analisis Lighthouse data 36.

Data 10.000 bersifat sintetis: 36 entri awal dipakai sebagai templat untuk membuat variasi atribut dan relasi. Karena itu, hasil hanya menggambarkan prototipe dan data uji ini, bukan katalog produksi Airbnb. Tidak ada responden atau pengisian UEQ pada skenario ini; angka di bawah merupakan pengukuran teknis, bukan hasil UX.

## Skenario penggunaan opsional

Sebelum menjalankan langkah, pastikan situs menampilkan “Dataset aktif: 10.000 properti”. Jika belum, pindahkan sumber katalog lewat tombol di header.

1. Cari akomodasi di Bali dan tentukan jumlah tamu.
2. Tambahkan filter harga minimum dan maksimum.
3. Urutkan hasil dari harga terendah.
4. Gunakan “Muat lebih banyak” untuk menelusuri beberapa halaman.
5. Buka satu properti, tambahkan ke wishlist, lalu kembali ke hasil pencarian.

Urutan tugas ini hanya menjadi checklist teknis/eksploratif tambahan. Tidak ada sesi peserta yang dilakukan atau dimasukkan ke penghitungan di bawah. Pengujian utama, Think Aloud, dan UEQ tetap mengacu pada penelitian dengan data 36.

## Prosedur Lighthouse

Pengukuran 10.000 dijalankan pada 8 Desember 2026 dengan 20 pasangan report lengkap (20 run Vue dan 20 run Svelte) pada route halaman awal. Urutan framework dibalik bergantian pada setiap pasangan. Halaman uji memakai Lighthouse desktop preset dan API D1 terpisah dengan 10.000 data. Lighthouse melaporkan versi 12.6.1.

Metrik yang dihitung mengikuti data 36:

- FCP, LCP, Speed Index, TBT, dan CLS.
- JavaScript transfer size, total transferred size, dan request count.

Setiap report diperiksa untuk memastikan URL dan metrik tersedia. Katalog yang dimuat oleh pasangan 10k memiliki total 10.000 properti.

## Metode perhitungan

Untuk setiap metrik deskriptif, dihitung n, mean, simpangan baku sampel (SD), median, Q1, Q3, IQR = Q3 − Q1, minimum, dan maksimum. Selisih per pasangan dᵢ = Vueᵢ − Svelteᵢ. Untuk FCP, LCP, Speed Index, TBT, CLS, dan ukuran transfer, angka lebih rendah berarti nilai metrik lebih baik.

Analisis inferensial mengikuti alur data 36:

- Diagnostik normalitas selisih memakai Shapiro–Wilk.
- Uji t berpasangan dua arah menghitung perbedaan mean pada metrik dengan selisih bervariasi.
- Pemeriksaan sensitivitas memakai pembalikan tanda dalam 100.000 simulasi.
- CI 95% mean selisih memakai bootstrap percentile 20.000 kali dengan mengambil ulang pasangan utuh.
- Ukuran efek dilaporkan sebagai Cohen d_z = mean(dᵢ) / SD(dᵢ), jika SD selisih tidak nol.
- Koreksi Holm dilakukan terpisah untuk keluarga lima metrik pada uji t dan pemeriksaan sensitivitas. Selisih konstan tidak diuji dengan uji t.

Metrik performa dan transfer dibaca secara deskriptif. Inferensi dibatasi pada pasangan run Lighthouse dalam lingkungan uji ini; 20 pasangan adalah pengulangan teknis, bukan 20 pengguna atau 20 perangkat.

## Hasil deskriptif: metrik performa

| Metrik | Framework | n | Mean | SD | Median | Q1 | Q3 | IQR | Min–maks |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| FCP (ms) | Vue | 20 | 406,262 | 39,502 | 399,245 | 377,791 | 425,986 | 48,195 | 356,602–524,717 |
| FCP (ms) | Svelte | 20 | 443,546 | 114,174 | 418,022 | 392,400 | 438,217 | 45,817 | 372,128–900,614 |
| LCP (ms) | Vue | 20 | 871,894 | 605,220 | 600,183 | 587,258 | 700,918 | 113,659 | 548,135–2.363,550 |
| LCP (ms) | Svelte | 20 | 785,475 | 534,425 | 587,508 | 574,005 | 668,342 | 94,337 | 543,961–2.437,197 |
| Speed Index (ms) | Vue | 20 | 940,750 | 628,495 | 673,312 | 634,882 | 905,913 | 271,031 | 551,018–2.838,448 |
| Speed Index (ms) | Svelte | 20 | 856,634 | 614,919 | 625,722 | 557,275 | 823,969 | 266,694 | 493,134–2.749,199 |
| TBT (ms) | Vue | 20 | 159,249 | 472,799 | 34,540 | 17,750 | 77,000 | 59,250 | 0–2.151,500 |
| TBT (ms) | Svelte | 20 | 38,949 | 63,708 | 10,500 | 0 | 38,980 | 38,980 | 0–229,000 |
| CLS | Vue | 20 | 0,000587 | ≈0 | 0,000587 | 0,000587 | 0,000587 | 0 | 0,000587–0,000587 |
| CLS | Svelte | 20 | 0,000587 | ≈0 | 0,000587 | 0,000587 | 0,000587 | 0 | 0,000587–0,000587 |

## Hasil deskriptif: transfer dan request

| Metrik | Framework | n | Mean | SD | Median | Q1 | Q3 | IQR | Min–maks |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| JavaScript transfer (byte) | Vue | 20 | 46.661,30 | 88,75 | 46.690,50 | 46.587 | 46.739 | 152 | 46.470–46.749 |
| JavaScript transfer (byte) | Svelte | 20 | 36.526,05 | 79,56 | 36.566,50 | 36.521,25 | 36.569,50 | 48,25 | 36.384–36.608 |
| Total transferred (byte) | Vue | 20 | 200.720,20 | 122.595,19 | 297.879 | 54.694 | 298.317,25 | 243.623,25 | 53.194–298.821 |
| Total transferred (byte) | Svelte | 20 | 190.598,35 | 122.772,54 | 287.784 | 44.124,25 | 288.459 | 244.334,75 | 43.660–288.860 |
| Request count | Vue | 20 | 12,40 | 2,01 | 14 | 10 | 14 | 4 | 10–14 |
| Request count | Svelte | 20 | 12,40 | 2,01 | 14 | 10 | 14 | 4 | 10–14 |

Selisih mean transfer JavaScript adalah 10.135,25 byte; mean Svelte 21,72% lebih rendah relatif terhadap Vue. Selisih mean total transfer adalah 10.121,85 byte; mean Svelte 5,04% lebih rendah. Rerata request count sama, yaitu 12,40. Semua ini merupakan ringkasan deskriptif, bukan kesimpulan inferensial untuk metrik sumber daya.

## Hasil uji berpasangan

| Metrik | n pasangan | Mean d (Vue−Svelte) | SD d | CI 95% bootstrap | Shapiro–Wilk p | t(19) | p mentah | p Holm | Cohen d_z |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| FCP (ms) | 20 | −37,284 | 90,703 | [−82,310; −5,734] | 0,000012 | −1,838 | 0,0817 | 0,4085 | −0,411 |
| LCP (ms) | 20 | 86,419 | 373,527 | [−29,499; 268,353] | <0,000001 | 1,035 | 0,3138 | 1,0000 | 0,231 |
| Speed Index (ms) | 20 | 84,116 | 592,366 | [−127,206; 362,558] | 0,000011 | 0,635 | 0,5330 | 1,0000 | 0,142 |
| TBT (ms) | 20 | 120,300 | 480,583 | [−6,971; 345,345] | <0,000001 | 1,119 | 0,2769 | 1,0000 | 0,250 |
| CLS | 20 | 0 | 0 | [0; 0] | — | — | — | — | — |

| Metrik | p sign-flip mentah | p sign-flip Holm | Keputusan setelah Holm |
|---|---:|---:|---|
| FCP | 0,0343 | 0,1713 | Tidak signifikan |
| LCP | 0,4029 | 1,0000 | Tidak signifikan |
| Speed Index | 0,6812 | 1,0000 | Tidak signifikan |
| TBT | 0,1833 | 0,7333 | Tidak signifikan |
| CLS | 1,0000 | 1,0000 | Selisih konstan; tidak diuji dengan uji t |

Untuk semua metrik yang diuji, nilai p terkoreksi Holm lebih besar dari 0,05. Jadi, pengulangan teknis pada skenario 10k ini belum menunjukkan perbedaan yang signifikan antara Vue dan Svelte setelah koreksi Holm.

CI bootstrap FCP berada di bawah nol, sedangkan uji t dan pemeriksaan sign-flip setelah Holm tidak signifikan. Selain itu, Shapiro–Wilk memberi indikasi bahwa distribusi selisih beberapa metrik menyimpang dari normal. Perbedaan antara CI bootstrap yang tidak disesuaikan dan uji hipotesis perlu dibaca hati-hati; jangan menyimpulkan keunggulan framework hanya dari CI FCP. Hasil inferensial utamanya di sini mengikuti nilai p setelah koreksi Holm, sementara CI dan pemeriksaan sign-flip berfungsi sebagai konteks dan sensitivitas.

## Rujukan deskriptif terhadap katalog 36

Tabel berikut menaruh mean skenario 10k di samping mean 36 dari analisis Lighthouse utama. Ini hanya pembanding deskriptif. Data 36 dikumpulkan pada situs lokal, sedangkan skenario 10k diukur pada situs Cloudflare Workers. Situs 10k juga menampilkan toggle dataset yang tidak ada pada build yang dipakai untuk pengukuran utama. Karena host, jaringan, dan build berbeda, selisih lintas ukuran data ini **tidak dapat dianggap sebagai efek kausal dari jumlah data**.

| Metrik | Vue 36 | Svelte 36 | Vue 10k | Svelte 10k |
|---|---:|---:|---:|---:|
| FCP (ms) | 288,479 | 288,538 | 406,262 | 443,546 |
| LCP (ms) | 469,563 | 469,218 | 871,894 | 785,475 |
| Speed Index (ms) | 300,278 | 296,943 | 940,750 | 856,634 |
| TBT (ms) | 0 | 0 | 159,249 | 38,949 |
| CLS | 0,000587 | 0,000587 | 0,000587 | 0,000587 |
| JavaScript transfer (byte) | 42.222,45 | 33.620,30 | 46.661,30 | 36.526,05 |
| Total transferred (byte) | 189.231,80 | 180.625,50 | 200.720,20 | 190.598,35 |
| Request count | 12,90 | 13,00 | 12,40 | 12,40 |

## Kesimpulan tambahan

Skenario ini menunjukkan hasil teknis untuk deployment uji dengan katalog sintetis 10.000 data. Setelah koreksi Holm, tidak ada metrik inti yang menunjukkan perbedaan signifikan pada pasangan Vue–Svelte. Secara deskriptif, Svelte memiliki mean transfer JavaScript dan total transfer lebih rendah pada batch ini; Vue memiliki mean FCP lebih rendah. Variasi LCP, Speed Index, dan TBT cukup lebar sehingga hasil tersebut tidak boleh diangkat sebagai kesimpulan umum.

Skenario dan hasil ini tidak menjadi bagian hasil utama, tidak mengubah analisis katalog 36, dan tidak menjawab perbandingan UX berdasarkan UEQ. Evaluasi pengguna terhadap katalog 10.000, bila kelak dilakukan, perlu dilaporkan sebagai studi eksploratif terpisah dengan tugas dan kondisi yang ditetapkan secara konsisten.

## Artefak perhitungan

Report Lighthouse mentah dan ringkasan CSV disimpan terpisah pada folder lokal yang diabaikan Git: artifacts/lighthouse/large-catalog-10k/. Folder tersebut berisi 20 pasangan report, manifest, nilai per run, serta tabel deskriptif dan inferensial.

