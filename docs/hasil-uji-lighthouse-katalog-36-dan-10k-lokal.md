# Uji tambahan Lighthouse pada 36 dan 10.000 properti

Lampiran kerja terpisah dari naskah skripsi. Pengujian ini membandingkan dua ukuran katalog pada konfigurasi lokal yang sama dan memakai build prototipe terbaru. Rekap pengujian 10.000 pada deployment lama dilaporkan terpisah. [Skenario historis Cloudflare](skenario-tambahan-katalog-10k.md)

**Ringkasan hasil.** Pada 10.000 properti, FCP Vue.js rata-rata 48,56 ms lebih cepat daripada Svelte (p Holm <0,0001). LCP dan Speed Index belum menunjukkan perbedaan setelah koreksi. FCP sudah berbeda pada kontrol 36 properti, dan uji perubahan selisih FCP dari 36 ke 10.000 menghasilkan p Holm 0,7644. Jadi, data ini belum menunjukkan bahwa penambahan ukuran katalog memperbesar selisih FCP antarkedua prototipe.

## Pertanyaan

- Pada katalog 10.000, apakah selisih Vue.js dan Svelte terbaca secara statistik pada metrik pemuatan?
- Apakah selisih Vue.js–Svelte berubah ketika ukuran katalog naik dari 36 ke 10.000?

## Skenario terkontrol

Pengukuran dimulai 13-12-2026 21:57:43 dan berakhir 13-12-2026 22:04:06 WIB. Lighthouse 12.6.1 berjalan di Chrome headless 159.0.0.0 dengan preset desktop, viewport 1.350 × 940, throttling simulasi RTT 40 ms dan throughput 10.240 Kbps, serta CPU ×1. Penyimpanan direset pada setiap navigasi. Permintaan HTTPS eksternal, termasuk foto properti, diblokir untuk mengurangi variasi jaringan. LCP pada konfigurasi ini mencerminkan pemuatan dengan aset lokal dan respons katalog.

Kedua frontend menggunakan build produksi, API ElysiaJS lokal, dan kode kueri yang sama. Server benchmark menyiapkan dua basis data SQLite di memori. Katalog 36 menggunakan seed utama, sedangkan katalog 10.000 menambahkan 9.964 entri sintetis. Setiap navigasi diverifikasi lewat respons API halaman pertama dengan total yang sesuai dan enam kartu per halaman. Keduanya tetap memakai pagination. Pengujian berfokus pada pemuatan awal.

Satu blok berisi empat observasi, yaitu Vue.js dan Svelte pada masing-masing ukuran katalog. Urutan framework dan ukuran katalog berimbang. Ada **20 blok dan 80 laporan valid**. Uji pada masing-masing katalog memakai 20 selisih berpasangan. Uji perubahan selisih memakai dua selisih dari blok yang sama, yaitu (Vue − Svelte) pada 10.000 dikurangi (Vue − Svelte) pada 36.

## Metode analisis

Selisih positif berarti nilai metrik Vue.js lebih tinggi daripada Svelte. Untuk kontras antarukuran katalog, nilai positif berarti selisih tersebut bergeser ke arah nilai Vue.js yang lebih tinggi ketika katalog diperbesar. Uji utama memakai uji t dua arah pada selisih per blok. Koreksi Holm dilakukan terpisah untuk perbandingan 36, perbandingan 10.000, dan uji perubahan selisih. Tiap keluarga berisi FCP, LCP, Speed Index, TBT, dan CLS, dengan α = 0,05. Selisih konstan diringkas secara deskriptif dan masuk koreksi sebagai p = 1. CI 95% merupakan interval t per metrik sebelum koreksi multipel. Uji pembalikan tanda eksak dengan Holm menjadi pemeriksaan sensitivitas dan mengandalkan pertukaran tanda yang layak. Shapiro–Wilk digunakan untuk diagnostik bentuk selisih.

## Hasil

| Metrik | Mean Vue 36 | Mean Svelte 36 | Mean Vue 10.000 | Mean Svelte 10.000 |
| --- | ---: | ---: | ---: | ---: |
| FCP (ms) | 339,69 | 379,03 | 334,41 | 382,97 |
| LCP (ms) | 613,59 | 550,62 | 671,26 | 674,41 |
| Speed Index (ms) | 368,75 | 379,69 | 373,02 | 389,30 |
| TBT (ms) | 3,20 | 1,38 | 6,15 | 6,50 |
| CLS | 0,000587 | 0,000587 | 0,000587 | 0,000587 |

### Selisih pada 36 properti

| Metrik | Mean kontras | CI 95% | p Holm | p pembalikan tanda Holm |
| --- | ---: | --- | ---: | ---: |
| FCP (ms) | -39,34 | [-50,60; -28,07] | <0,0001 | <0,0001 |
| LCP (ms) | 62,97 | [16,65; 109,29] | 0,0414 | 0,0430 |
| Speed Index (ms) | -10,94 | [-41,73; 19,85] | 0,9322 | 1,0000 |
| TBT (ms) | 1,82 | [-1,32; 4,97] | 0,7192 | 0,7266 |
| CLS | 0,000000 | — | — | — |

**Pada katalog 36.** Bukti perbedaan pada uji utama muncul untuk FCP (p Holm <0,0001, uji sensitivitas memberi keputusan searah), LCP (p Holm 0,0414, uji sensitivitas memberi keputusan searah).

Shapiro–Wilk memberi indikasi penyimpangan dari normal pada FCP, Speed Index, TBT. Baca hasil ini bersama pembalikan tanda dan besar selisihnya.

### Selisih pada 10.000 properti

| Metrik | Mean kontras | CI 95% | p Holm | p pembalikan tanda Holm |
| --- | ---: | --- | ---: | ---: |
| FCP (ms) | -48,56 | [-59,20; -37,92] | <0,0001 | <0,0001 |
| LCP (ms) | -3,15 | [-45,35; 39,04] | 1,0000 | 1,0000 |
| Speed Index (ms) | -16,28 | [-31,57; -0,99] | 0,1524 | 0,1379 |
| TBT (ms) | -0,35 | [-5,85; 5,15] | 1,0000 | 1,0000 |
| CLS | 0,000000 | — | — | — |

**Pada katalog 10.000.** Bukti perbedaan pada uji utama muncul untuk FCP (p Holm <0,0001, uji sensitivitas memberi keputusan searah).

CI Speed Index pada 10.000 berada di bawah nol sebelum koreksi multipel. Keputusan untuk keluarga metrik mengikuti p Holm 0,1524 dan sejalan dengan pemeriksaan sensitivitas, p Holm 0,1379.

Shapiro–Wilk memberi indikasi penyimpangan dari normal pada LCP, Speed Index, TBT. Baca hasil ini bersama pembalikan tanda dan besar selisihnya.

### Perubahan selisih saat ukuran katalog naik

| Metrik | Mean kontras | CI 95% | p Holm | p pembalikan tanda Holm |
| --- | ---: | --- | ---: | ---: |
| FCP (ms) | -9,22 | [-23,46; 5,02] | 0,7644 | 0,7753 |
| LCP (ms) | -66,12 | [-123,81; -8,43] | 0,1344 | 0,1353 |
| Speed Index (ms) | -5,34 | [-30,51; 19,83] | 1,0000 | 1,0000 |
| TBT (ms) | -2,17 | [-8,31; 3,96] | 1,0000 | 1,0000 |
| CLS | 0,000000 | — | — | — |

**Perubahan selisih dari 36 ke 10.000.** Uji berpasangan belum memberikan bukti perbedaan pada metrik dalam keluarga ini setelah koreksi Holm.

Shapiro–Wilk memberi indikasi penyimpangan dari normal pada TBT. Baca hasil ini bersama pembalikan tanda dan besar selisihnya.

## Jawaban untuk Core Web Vitals dan kesimpulan awal

Core Web Vitals terdiri dari LCP, INP, dan CLS. FCP dan Speed Index tetap berguna untuk analisis Lighthouse, tetapi berada di luar tiga Core Web Vitals. Audit navigasi ini menyediakan LCP dan CLS. INP memerlukan interaksi pengguna dan tidak diukur di skenario ini. TBT dilaporkan sebagai metrik laboratorium tersendiri. Kategori atau ambang Core Web Vitals menunjukkan kualitas kinerja. Bukti perbedaan antara dua framework berasal dari analisis selisih berpasangan. [Definisi Web Vitals](https://web.dev/articles/vitals)

Hasil 10.000 merupakan temuan untuk skenario tambahan. Kalimat tentang 20 blok Lighthouse pada pengujian awal tetap berlaku untuk data awal itu. Bukti bahwa ukuran katalog mengubah selisih framework harus dibaca dari uji perubahan selisih. Perbedaan status signifikan antara dua tabel per ukuran saja belum menunjukkan adanya perubahan efek. Nilai p di atas ambang tidak menentukan kesetaraan. Implikasi praktis perlu mempertimbangkan besar perbedaan, ketidakpastian, dan pengujian pada satu perangkat dengan foto eksternal diblokir.

## Data dan reproduksi

- [Manifest dan verifikasi ukuran katalog](../artifacts/lighthouse/catalog-size-local/comparative-20/manifest.json)
- [Nilai per observasi](../artifacts/lighthouse/catalog-size-local/comparative-20/values.csv)
- [Ringkasan statistik lengkap](../artifacts/lighthouse/catalog-size-local/comparative-20/analysis.json)
- [Skrip koleksi](../artifacts/lighthouse/catalog-size-local/collect.cjs), [server lokal](../artifacts/lighthouse/catalog-size-local/serve.ts), dan [skrip analisis](../artifacts/lighthouse/catalog-size-local/analyze.py)
