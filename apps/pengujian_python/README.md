# Pengujian Python

Notebook `analisis_pengujian.ipynb` membaca 20 pasangan report dari `artifacts/lighthouse/paired/manifest.json`. Setiap pasangan memiliki satu report VueJS dan satu report Svelte dengan `pair_id` yang sama. Run dari dua batch lama tidak digunakan untuk inferensi berpasangan.

Jalankan dari root repository:

```powershell
pnpm run jupyter:analysis
```

Notebook juga memuat analisis UEQ dari `apps/skripsi-exel/data_responden.csv`. Perhitungan terpisah ada di `analisis_ueq.py`: keenam skala diringkas secara deskriptif, lalu Efficiency dan Perspicuity diuji dengan uji t berpasangan dua arah dan koreksi Holm.

Untuk menjalankan langsung dari folder ini:

```powershell
uv run --project . python -m jupyterlab analisis_pengujian.ipynb
```

Notebook melaporkan statistik deskriptif tiap framework dan selisih per pasangan (`vue_i - svelte_i`). Uji t berpasangan diterapkan pada metrik dengan selisih yang bervariasi, dengan Q–Q plot dan Shapiro–Wilk sebagai diagnostik. Pembalikan tanda digunakan untuk memeriksa sensitivitas terhadap pilihan uji. Kedua analisis memakai koreksi Holm. Interval bootstrap dihitung dengan mengambil ulang pasangan utuh, dan Cohen `d_z` dilaporkan bila simpangan baku selisih lebih dari nol.

Pilih kernel `Python (pengujian_python)` di VS Code atau JupyterLab agar dependensi project tersedia. Report React tidak masuk dalam perbandingan utama VueJS–Svelte.
