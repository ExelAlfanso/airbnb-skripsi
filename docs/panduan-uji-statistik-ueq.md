# Panduan uji statistik UEQ untuk skripsi

Pertanyaan yang dijawab uji ini adalah **apakah rata-rata skor UEQ Vue.js dan Svelte berbeda pada skala Efficiency, Perspicuity, dan Dependability?** Ada 20 responden. Setiap orang mencoba kedua prototipe dan mengisi UEQ setelah tiap sesi. Jadi, 40 isian menghasilkan **20 pasangan** untuk desain *within-subject*.

## 1. Cocokkan jawaban orang yang sama

**Caranya.** Pastikan tiap responden punya satu isian Prototipe A (Vue.js) dan satu isian Prototipe B (Svelte). Periksa nama atau ID, label prototipe, urutan sesi, dan strata perangkat. Kalau data meragukan, cek catatan sesi atau rekaman sebelum memutuskan pasangan. A dan B adalah label prototipe. Kelompok urutan mencatat prototipe mana yang dicoba lebih dulu.

**Alasannya.** Penilaian dasar tiap orang bisa berbeda. Dengan memasangkan A dan B milik orang yang sama, kita mengukur perubahan penilaian orang tersebut. Kalau dua isian berasal dari orang yang berbeda, selisihnya bisa mencerminkan perbedaan cara mereka memberi nilai.

[CSV responden](../apps/skripsi-exel/data_responden.csv)

## 2. Ubah jawaban menjadi skor enam skala UEQ

**Caranya.** Ubah setiap jawaban 1–7 menjadi skor −3 sampai +3. Angka 4 selalu menjadi 0. Bila kata positif ada di kanan, hitung `jawaban − 4`. Bila kata positif ada di kiri, hitung `4 − jawaban`. Setelah itu, rata-ratakan skor butir yang termasuk dalam satu skala untuk setiap responden pada setiap prototipe. Contohnya, empat skor butir 2, 3, 2, dan 2 menghasilkan skor skala 2,25.

**Alasannya.** Arah pasangan kata pada kuesioner bervariasi. Pembalikan skor membuat angka yang lebih tinggi selalu berarti penilaian yang lebih positif. Pengelompokan butir menghasilkan enam skor yang mengukur aspek pengalaman yang berbeda.

Untuk gambaran umum, sajikan rata-rata tiap skala untuk masing-masing prototipe dan selisih rata-ratanya. Keenam skala itu adalah *Attractiveness*, *Perspicuity*, *Efficiency*, *Dependability*, *Stimulation*, dan *Novelty*.

[Kode penskoran UEQ](../apps/pengujian_python/analisis_ueq.py)

## 3. Tentukan skala yang diuji dan hipotesisnya

Tiga skala yang diuji mencakup kualitas pragmatis UEQ, yaitu aspek pengalaman yang langsung berkaitan dengan penggunaan prototipe untuk menyelesaikan tugas.

| Skala | Yang dinilai responden | Kaitannya dengan tugas |
| --- | --- | --- |
| *Efficiency* | Seberapa efisien penggunaan prototipe menurut responden | Mencari properti, mengisi filter, dan mengurutkan hasil dengan langkah yang wajar. |
| *Perspicuity* | Seberapa mudah prototipe dipahami dan dipelajari | Memahami fungsi tombol, isi filter, dan kapan filter diterapkan. |
| *Dependability* | Seberapa terkendali dan dapat diprediksi interaksinya | Memahami apakah filter sudah berlaku atau properti sudah masuk wishlist setelah melakukan tindakan. |

Untuk setiap skala, **H₀** menyatakan rata-rata selisih di populasi yang menjadi sasaran penelitian adalah nol. **H₁** menyatakan rata-rata selisih itu berbeda dari nol. Pengujiannya **dua arah** karena perbedaan bisa mengarah ke Vue.js atau Svelte.

Pengujian ini disebut **eksploratif** karena pemilihan skala dilakukan setelah peninjauan awal hasil deskriptif dan transkrip. Tiga skala lainnya tetap disajikan secara deskriptif.

## 4. Hitung selisih untuk setiap responden

**Caranya.** Untuk tiap skala yang diuji, hitung `skor Vue.js − skor Svelte` milik orang yang sama. Ulangi hingga ada 20 selisih per skala. Misalnya, skor 2,25 di Vue.js dan 2,00 di Svelte menghasilkan selisih +0,25.

- **Positif** berarti skor Vue.js lebih tinggi.
- **Negatif** berarti skor Svelte lebih tinggi.
- **Nol** berarti kedua skor untuk pasangan itu sama.

**Alasannya.** Satu selisih merangkum perbandingan untuk satu orang. Rata-rata dari 20 selisih menjawab seberapa besar dan ke mana arah perbedaan yang terlihat pada sampel.

## 5. Cek apakah uji t berpasangan layak

**Caranya.** Periksa distribusi 20 **selisih** pada setiap skala. Q–Q plot membantu melihat apakah titik-titik secara umum mengikuti garis acuan distribusi normal. Pagar IQR membantu menandai selisih yang jauh dari kebanyakan nilai. Shapiro–Wilk bisa dipakai sebagai informasi tambahan. Pada sampel 20 pasangan, hasil Shapiro–Wilk di atas 0,05 hanya menunjukkan bahwa uji tersebut belum menemukan bukti kuat penyimpangan dari normalitas.

**Alasannya.** Uji t berpasangan bekerja pada selisih. Untuk data ini, uji mengandalkan selisih antarpasangan yang independen dan distribusi selisih yang kira-kira normal. Satu pasangan berasal dari satu responden. Selisih yang sangat ekstrem bisa menarik rata-rata ke satu arah, sehingga perlu diperiksa kembali ke data sumber.

Pada data skripsi, titik Q–Q plot secara umum mengikuti garis acuan. Pagar 1,5 × IQR menandai satu nilai pada *Efficiency* dan dua pada *Dependability*. Seluruh selisih berada di dalam pagar 3 × IQR. Analisis memakai semua 20 pasangan.

[Q–Q plot selisih skor UEQ](../apps/skripsi-exel/img/qq-plot-ueq.png)

## 6. Jalankan uji t berpasangan dua arah

**Caranya.** Jalankan satu uji untuk tiap skala. Secara hitungan, ini setara dengan mengambil 20 selisih dari satu skala lalu menguji apakah rata-ratanya berbeda dari nol. Berikut cara membaca hasilnya.

| Output | Cara membacanya |
| --- | --- |
| Rata-rata selisih | Perkiraan besar perbedaan dalam poin UEQ. Tandanya menunjukkan prototipe dengan skor lebih tinggi pada sampel. |
| Statistik *t* | Rata-rata selisih dibagi *standard error*, yaitu ukuran ketidakpastian estimasi rata-rata. Nilai absolut *t* makin besar ketika estimasi selisih makin jauh dari nol dibanding ketidakpastiannya. |
| CI 95% | Rentang nilai selisih rerata yang masih sesuai dengan data pada tingkat kepercayaan 95%, berdasarkan model uji. Jika rentangnya melewati nol, hasilnya masih sesuai dengan kemungkinan perbedaan ke kedua arah. |
| *p* mentah | Jika H₀ dan asumsi uji berlaku, peluang mendapatkan statistik uji yang setidaknya sama ekstremnya dengan hasil yang teramati, ke arah mana pun. |

**Alasannya.** Orang yang sama menilai dua prototipe, sehingga uji berpasangan sesuai dengan desain penelitian. Dengan 20 pasangan, derajat kebebasan uji adalah 19. Interval kepercayaan membantu melihat besar perbedaan yang masih masuk akal berdasarkan data.

## 7. Koreksi tiga p-value dengan Holm

**Caranya.** Koreksi ketiga *p-value* mentah sebagai satu kelompok, lalu bandingkan *p* Holm setiap skala dengan batas 0,05. Nilai *p* Holm ≤ 0,05 dianggap signifikan untuk kelompok pengujian ini.

**Alasannya.** Makin banyak hipotesis diuji, makin besar peluang membuat setidaknya satu klaim perbedaan yang keliru. Koreksi Holm mengendalikan peluang itu pada tingkat 5% untuk ketiga uji UEQ.

Contoh dari data skripsi. *Dependability* punya *p* mentah terkecil, sekitar 0,2430. Holm mengurutkan ketiga *p-value* dari yang terkecil dan memakai pengali 3, 2, lalu 1. Untuk *Dependability*, hasilnya sekitar 0,7289 karena perhitungan memakai angka sebelum pembulatan. Pada urutan berikutnya, Holm membatasi hasil maksimum pada 1 dan menjaga agar nilai terkoreksi tidak turun dari urutan sebelumnya. Karena itu, *p* Holm untuk *Perspicuity* dan *Efficiency* sama-sama 1,0000.

## 8. Baca hasil dan tulis kesimpulan

| Skala | Pasangan | Rata-rata selisih Vue.js − Svelte | CI 95% per skala | *t* | *p* mentah | *p* Holm |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| *Efficiency* | 20 | −0,063 | [−0,488; 0,363] | −0,307 | 0,7621 | 1,0000 |
| *Perspicuity* | 20 | +0,100 | [−0,236; 0,436] | +0,623 | 0,5409 | 1,0000 |
| *Dependability* | 20 | +0,163 | [−0,120; 0,445] | +1,205 | 0,2430 | 0,7289 |

CI 95% di tabel dihitung untuk masing-masing skala. Keputusan signifikansi untuk kelompok tiga uji menggunakan *p* Holm.

**Contoh membaca satu baris.** *Dependability* pada sampel lebih tinggi 0,163 poin untuk Vue.js. Intervalnya membentang dari −0,120 sampai +0,445, dan *p* Holm 0,7289 berada di atas 0,05. Data ini belum memberikan bukti statistik yang cukup untuk menyimpulkan ada perbedaan rata-rata *Dependability*.

**Kalimat untuk laporan atau sidang.** “Berdasarkan 20 pasangan penilaian, uji t berpasangan dua arah dengan koreksi Holm belum menemukan perbedaan yang signifikan pada *Efficiency*, *Perspicuity*, dan *Dependability*. Interval kepercayaan ketiganya masih mencakup nol, sehingga data ini juga belum cukup untuk menyatakan kedua prototipe setara.”

[Hasil lengkap di Bab V](../apps/skripsi-exel/bab5.tex)

## 9. Hubungkan hasil dengan Think Aloud

Setelah membaca hasil statistik, pakai temuan Think Aloud untuk menjelaskan pengalaman yang muncul selama tugas. Misalnya, kalau rekaman menunjukkan responden mengulang langkah karena ragu apakah filter sudah aktif, jelaskan kapan dan pada prototipe mana itu terjadi. Kaitkan ucapan dengan kutipan transkrip, serta tindakan dan hasil tugas dengan rekaman video. Perhitungan *p-value* sepenuhnya berasal dari skor UEQ berpasangan.

## Menjalankan ulang di Jupyter

1. Buka terminal di folder `behance-skripsi`.
2. Jalankan `pnpm run jupyter:analysis`.
3. Di notebook, cari bagian **Analisis UEQ: deskriptif dan uji tiga skala**, lalu jalankan sel di bawahnya.
4. Periksa jumlah pasangan terlebih dahulu. Baca tabel deskriptif enam skala, pemeriksaan selisih dan Q–Q plot, lalu tabel uji t dengan CI 95% dan *p* Holm.

[Notebook analisis pengujian](../apps/pengujian_python/analisis_pengujian.ipynb)
