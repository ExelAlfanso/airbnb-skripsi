# Use case pengujian komputasional Prototipe A dan B

## Ruang lingkup

Prototipe A adalah Vue 3 dan Prototipe B adalah Svelte 5. Berdasarkan [Bab 3 laporan](../apps/skripsi-exel/bab3.tex), pengamatan Lighthouse dilakukan pada **pemuatan route utama** dalam production build tanpa interaksi pengguna lain. Oleh karena itu use case yang diukur adalah **membuka katalog dan melihat daftar properti awal**. Diagram ini berlaku untuk masing-masing prototipe secara terpisah.

Pencarian, filter, sorting, detail, wishlist, dan load more merupakan fitur prototipe dan diperiksa sebagai kesiapan tugas UX, tetapi bukan interaksi yang diukur dalam observasi Lighthouse laporan. Memuat form atau tombol pada halaman awal tidak berarti interaksi terhadap kontrol itu diukur.

## 1. Diagram use case

Mermaid tidak memiliki notasi khusus diagram use case UML. Kotak berikut menunjukkan batas sistem, oval menunjukkan tujuan pengguna, dan garis menunjukkan hubungan, bukan urutan. API katalog adalah sistem pendukung eksternal. Lighthouse berperan sebagai alat pengukuran, bukan pengguna aplikasi.

```mermaid
flowchart LR
    U["Pengguna"]
    L["Lighthouse: alat pengukuran"]
    API["API katalog lokal"]
    subgraph SYS["Satu prototipe: A Vue atau B Svelte"]
        UC(["Membuka katalog dan melihat daftar properti awal"])
    end
    U --- UC
    L -. "memuat route utama dan mengukur" .-> UC
    UC --- API
```

| Elemen | Keterangan |
| --- | --- |
| Tujuan pengguna | Melihat halaman katalog beserta daftar properti awal. |
| Kondisi awal | Route utama dibuka pada production build dalam browser dengan konteks baru. |
| Alur normal | Frontend dimuat, meminta opsi katalog dan halaman pertama, kemudian menampilkan hasil dan kartu properti. |
| Alur alternatif | Jika request gagal atau tidak ada hasil, aplikasi menampilkan status yang sesuai; ini adalah perilaku aplikasi, bukan skenario kegagalan Lighthouse yang ditetapkan dalam laporan. |
| Data dan layanan | API Elysia lokal dan SQLite in-memory dari migrasi serta seed yang sama. Gambar berasal dari URL aset pada dataset. |
| Pengukuran | FCP, LCP, Speed Index, TBT, CLS, serta ukuran JavaScript, total transferred size dan request count sebagai ukuran sumber daya. |

Laporan menetapkan 20 blok berpasangan: satu run Vue dan satu run Svelte per blok, dengan urutan bergantian dan kondisi pengujian yang disamakan. Pemeriksaan lima alur tugas UX sebelum pengukuran hanya memeriksa kesiapan dan tidak menghasilkan observasi Lighthouse. Rincian operasional: [panduan Lighthouse](../tests/performance/README.md).

## 2. Diagram alur fitur per framework

Setiap diagram berdiri sendiri agar mekanisme Vue dan Svelte mudah dibaca. Keduanya mengakses API, kontrak, schema, seed katalog, dan URL gambar yang sama. Runtime API lokal memakai Bun dan SQLite in-memory untuk Lighthouse; evaluasi UX memakai Worker dan D1.

### 2.1 Prototipe A: Vue 3

```mermaid
flowchart LR
    subgraph F["Alur fitur"]
        direction LR
        F1["Katalog awal<br/>route utama /"]
        F2["Search, filter, sorting<br/>submit form"]
        F3["Load more<br/>halaman berikutnya"]
        F4["Detail dan navigasi<br/>buka kartu / Back-Forward"]
        F5["Wishlist<br/>toggle di kartu / detail"]
    end

    L["Lighthouse memuat route utama"] --> F1

    subgraph V["Low-level Vue"]
        direction LR
        V1["Build: .vue + Vite<br/>template → render function + patch flags"]
        V2["Mount dan lifecycle<br/>createApp(App).mount('#app')<br/>onMounted + listener popstate"]
        V3["Komponen anak<br/>SearchFilters: v-model → emit<br/>PropertyGrid/PropertyCard: v-for, @open / @toggle-wishlist<br/>PropertyDetail: @back"]
        V4["PropertyExplorer<br/>initialize · handleSearch (URL/page 1)<br/>loadProperties (replace/append)<br/>openProperty · handlePopState · toggleWishlist<br/>Load more: @click"]
        V5["catalog.ts + Eden client<br/>URL/query + fetch opsi, daftar, detail"]
        V6["State Vue<br/>shallowRef + computed<br/>draft form: reactive; status opsi/list/detail"]
        V7["Renderer Vue<br/>render function → VNode → patch DOM"]
        V1 --> V2
        V2 --> V4
        V3 --> V4
        V4 --> V5
        V5 --> V6
        V4 -. "wishlist lokal, tanpa request" .-> V6
        V6 --> V7
        V7 -. "input dan aksi pengguna" .-> V3
    end

    subgraph D["API dan data bersama"]
        API["API Elysia<br/>GET /locations, /property-types, /amenities<br/>GET /properties dan /properties/:identifier"]
        DB["Data katalog yang sama<br/>SQLite in-memory untuk Lighthouse<br/>Cloudflare D1 untuk UX"]
        API <--> DB
    end

    F1 --> V2
    F2 --> V3
    F3 --> V4
    F4 --> V2
    F4 --> V3
    F5 --> V3
    V5 -->|request| API
    API -->|JSON response| V5
    V7 --> IMG["URL gambar eksternal"]
```

### 2.2 Prototipe B: Svelte 5

```mermaid
flowchart LR
    subgraph F["Alur fitur"]
        direction LR
        F1["Katalog awal<br/>route utama /"]
        F2["Search, filter, sorting<br/>submit form"]
        F3["Load more<br/>halaman berikutnya"]
        F4["Detail dan navigasi<br/>buka kartu / Back-Forward"]
        F5["Wishlist<br/>toggle di kartu / detail"]
    end

    L["Lighthouse memuat route utama"]

    subgraph S["Low-level Svelte 5"]
        direction LR
        S1["Build: .svelte + Vite<br/>compiler → kode pembuat/pembarui DOM"]
        S2["Mount dan lifecycle<br/>mount(App, { target })<br/>onMount + &lt;svelte:window onpopstate&gt;"]
        S3["Komponen anak<br/>SearchFilters: bind:value → callback<br/>PropertyGrid keyed each · PropertyCard callback props<br/>PropertyDetail: back callback"]
        S4["PropertyExplorer<br/>initialize · handleSearch (URL/page 1)<br/>loadProperties (replace/append)<br/>openProperty · handlePopState · toggleWishlist<br/>Load more: onclick"]
        S5["catalog.ts + Eden client<br/>URL/query + fetch opsi, daftar, detail"]
        S6["State Svelte 5<br/>$state.raw + $derived<br/>draft form: $state; status opsi/list/detail"]
        S7["Compiler + runtime Svelte<br/>kode terkompilasi memperbarui DOM terkait"]
        S1 --> S2
        S2 --> S4
        S3 --> S4
        S4 --> S5
        S5 --> S6
        S4 -. "wishlist lokal, tanpa request" .-> S6
        S6 --> S7
        S7 -. "input dan aksi pengguna" .-> S3
    end

    subgraph D["API dan data bersama"]
        API["API Elysia<br/>GET /locations, /property-types, /amenities<br/>GET /properties dan /properties/:identifier"]
        DB["Data katalog yang sama<br/>SQLite in-memory untuk Lighthouse<br/>Cloudflare D1 untuk UX"]
        API <--> DB
    end

    L --> F1
    F1 --> S2
    F2 --> S3
    F3 --> S4
    F4 --> S2
    F4 --> S3
    F5 --> S3
    S5 -->|request| API
    API -->|JSON response| S5
    S7 --> IMG["URL gambar eksternal"]
```

Katalog awal memuat opsi lokasi, tipe, dan amenitas secara paralel dengan halaman pertama properti. Search, filter, sorting, serta load more mengirim query ke API; detail mengambil data properti berdasarkan identifier pada URL. API mengirim balik JSON untuk memperbarui state dan merender ulang bagian tampilan terkait. Wishlist hanya mengubah state frontend dan tidak memanggil endpoint mutasi.

Lighthouse mengukur hanya alur **F1: membuka route utama dan melihat daftar awal**. F2–F5 adalah alur fitur yang diperiksa untuk kesiapan UX, bukan interaksi yang diukur dalam observasi Lighthouse. Satu run menjalankan satu framework. Gambar dimuat dari URL eksternal yang sama pada kedua prototipe.

## 3. Alur low-level Vue dan Svelte

Bagian ini memperbesar jalur render F1 pada diagram gabungan. Fase build mendahului pengukuran dan menghasilkan artefak yang dipakai browser; waktu kompilasi build itu sendiri bukan metrik Lighthouse saat memuat halaman.

### 3.1 Prototipe A: Vue dan Virtual DOM

```mermaid
flowchart TD
    subgraph BUILD["Build"]
        V1["File .vue"] --> V2["Compiler Vue dan plugin Vite"]
        V2 --> V3["Render function dan petunjuk optimasi"]
    end
    subgraph RUN["Runtime browser: route utama"]
        V4["Mount: render function menghasilkan VNode"] --> V5["Renderer membuat DOM awal dan melacak dependensi"]
        V5 --> V6["onMounted: initialize"]
        V6 --> V7["Request opsi dan halaman 1 secara paralel"]
        V7 --> V8["Respons: ganti shallowRef opsi, properties, pagination"]
        V8 --> V9["Update reaktif dan render function menghasilkan VNode baru"]
        V9 --> V10["Renderer membandingkan VNode dan patch DOM"]
        V10 --> V11["Browser menampilkan form dan kartu"]
    end
    V3 --> V4
```

Vue mengompilasi template menjadi render function. Saat state yang digunakan untuk render berubah, runtime memperbarui representasi Virtual DOM dan melakukan patch pada DOM. Compiler dapat memberi petunjuk untuk mengurangi pekerjaan patch; rincian: [Vue Rendering Mechanism](https://vuejs.org/guide/extras/rendering-mechanism).

### 3.2 Prototipe B: Svelte 5 dan compiler

```mermaid
flowchart TD
    subgraph BUILD["Build"]
        S1["File .svelte dan runes"] --> S2["Compiler Svelte dan plugin Vite"]
        S2 --> S3["JavaScript untuk membuat dan memperbarui DOM"]
    end
    subgraph RUN["Runtime browser: route utama"]
        S4["Kode terkompilasi dan runtime membuat DOM awal"] --> S5["onMount: initialize"]
        S5 --> S6["Request opsi dan halaman 1 secara paralel"]
        S6 --> S7["Respons: ganti state.raw opsi, properties, pagination"]
        S7 --> S8["Runtime menandai dependensi reaktif yang berubah"]
        S8 --> S9["Kode terkompilasi dan runtime memperbarui DOM terkait"]
        S9 --> S10["Browser menampilkan form dan kartu"]
    end
    S3 --> S4
```

Compiler Svelte menghasilkan kode yang bekerja dengan runtime untuk membuat dan memperbarui DOM, tanpa tahap rekonsiliasi pohon Virtual DOM seperti alur Vue. Svelte tetap memakai runtime dan reaktivitas selama aplikasi berjalan. Rincian: [Svelte compiler](https://svelte.dev/docs/svelte/svelte-compiler) dan [reaktivitas Svelte 5](https://svelte.dev/blog/svelte-5-is-alive).

### 3.3 Perbandingan dan kaitannya dengan pengukuran

| Tahap | Vue | Svelte | Relevansi potensial |
| --- | --- | --- | --- |
| Build | Template menjadi render function dengan petunjuk optimasi | Komponen menjadi kode untuk membuat dan memperbarui DOM | Artefak JavaScript yang dihasilkan berkontribusi pada ukuran dan pekerjaan saat load. |
| Mount | Renderer membuat DOM dari VNode | Kode terkompilasi dan runtime membuat DOM | Waktu pembuatan tampilan awal dapat berkontribusi pada metrik pemuatan. |
| Respons API | `shallowRef` diganti; `computed` menyediakan nilai turunan | `$state.raw` diganti; `$derived` menyediakan nilai turunan | Respons memicu pembaruan tampilan daftar dan jumlah hasil. |
| Update | Render dan patch VNode dengan bantuan optimasi compiler | Pembaruan DOM terkait melalui kode terkompilasi dan runtime | Biaya scripting dan rendering dapat berbeda menurut workload. |

Perbedaan ini adalah mekanisme yang layak dibandingkan, bukan bukti framework mana yang lebih cepat. FCP, LCP, dan Speed Index juga dipengaruhi API, gambar, dan jaringan; TBT menunjukkan pemblokiran saat pemuatan, bukan waktu respons untuk pencarian atau load more. CLS mengukur stabilitas visual, bukan biaya Virtual DOM secara langsung. Gunakan hasil berulang dan kondisi terkendali untuk menafsirkan perbedaan.

## 4. Rujukan implementasi

- [Entry point Vue](../apps/airbnb-vue-app/src/main.ts) dan [entry point Svelte](../apps/airbnb-svelte-app/src/main.ts).
- [PropertyExplorer Vue](../apps/airbnb-vue-app/src/components/PropertyExplorer.vue) dan [PropertyExplorer Svelte](../apps/airbnb-svelte-app/src/components/PropertyExplorer.svelte).
- [Catalog Vue](../apps/airbnb-vue-app/src/catalog.ts) dan [Catalog Svelte](../apps/airbnb-svelte-app/src/catalog.ts).
- [Bab 3 laporan penelitian](../apps/skripsi-exel/bab3.tex) dan [panduan Lighthouse](../tests/performance/README.md).
- [Penjelasan seluruh alur fitur Vue dan Svelte](09-vue-svelte-feature-workflow.md).
