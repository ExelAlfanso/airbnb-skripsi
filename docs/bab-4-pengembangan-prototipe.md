# BAB IV — PENGEMBANGAN PROTOTIPE

## 4.1 Analisis kebutuhan

Penelitian mengembangkan dua prototipe katalog akomodasi bergaya Airbnb. Prototipe A menggunakan Vue 3 dan Prototipe B menggunakan Svelte 5. Keduanya menjadi lingkungan uji (*test bed*) untuk membandingkan implementasi frontend. Setiap prototipe menyediakan katalog, pencarian, penyaringan, pengurutan, pemuatan halaman lanjutan, detail properti, dan penyimpanan properti selama sesi.

Aktor utama adalah pengunjung katalog. Pengunjung dapat melihat informasi properti dan mengubah status simpan selama aplikasi masih terbuka. Akun pengguna, pemesanan, pembayaran, dan penyimpanan wishlist antar sesi berada di luar ruang lingkup.

### 4.1.1 Kebutuhan fungsional

| ID | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| KF-01 | Menampilkan katalog properti dengan kartu berisi ringkasan. | Halaman awal menampilkan kartu properti dan jumlah total hasil. Katalog utama menampilkan enam kartu awal saat seluruh 36 properti tersedia. |
| KF-02 | Mencari properti berdasarkan kata kunci. | Setelah **Cari Properti** dipilih, hasil mencakup properti yang cocok dengan kata kunci pada judul, lokasi, atau jenis properti. Pencarian mengabaikan perbedaan huruf besar dan kecil. |
| KF-03 | Menyaring berdasarkan lokasi, jenis, rentang harga, kapasitas, dan amenitas. | Hasil memenuhi semua kriteria aktif. Batas harga bersifat inklusif, kapasitas merupakan batas minimum, dan seluruh amenitas yang dipilih harus terpenuhi. |
| KF-04 | Mengurutkan hasil berdasarkan rekomendasi, harga terendah, harga tertinggi, atau rating tertinggi. | Setelah formulir diterapkan, seluruh hasil yang memenuhi filter diurutkan sebelum dipotong menjadi halaman. Harga atau rating yang sama dipecahkan dengan ID untuk mode pengurutan terkait. |
| KF-05 | Membagi hasil ke dalam halaman melalui API. | Respons memuat `data` dan metadata `page`, `limit`, `total`, `totalPages`, dan `hasMore`. Perubahan pencarian, filter, atau urutan memulai kueri dari halaman 1. |
| KF-06 | Menambah hasil melalui tombol **Muat lebih banyak**. | Batch berikutnya ditambahkan di bawah kartu yang sudah tampil dengan kueri aktif yang sama. Tombol dinonaktifkan selama pemuatan dan disembunyikan setelah halaman terakhir. |
| KF-07 | Membuka detail properti dan kembali ke katalog. | Pilihan pada kartu membuka detail berdasarkan slug. Pengguna dapat kembali ke daftar dan kueri sebelumnya saat navigasi berasal dari katalog. |
| KF-08 | Menyimpan dan membatalkan simpan properti selama sesi. | Status satu properti konsisten antara kartu dan detail selama sesi halaman yang sama. Pemuatan daftar atau detail tidak menimpa status lokal yang sudah berubah. |
| KF-09 | Memulihkan kondisi pencarian atau mengatur ulang filter. | **Reset filter** memulihkan nilai awal dan memuat halaman 1. Kueri pada URL dapat dibaca kembali saat halaman dibuka atau navigasi riwayat digunakan. |
| KF-10 | Menyajikan keadaan memuat, hasil kosong, dan kegagalan. | Aplikasi membedakan keadaan sedang memuat, kueri yang sah tanpa hasil, dan kegagalan permintaan. Pengguna dapat mereset filter pada hasil kosong atau mencoba memuat kembali setelah kegagalan daftar. |

### 4.1.2 Kebutuhan nonfungsional dan kontrol eksperimen

| ID | Kebutuhan nonfungsional | Cara memeriksa |
|---|---|---|
| KNF-01 | Antarmuka responsif. | Periksa katalog dan detail pada viewport perangkat penelitian. Kontrol pencarian, filter, dan wishlist tetap dapat dijangkau; konten utama tidak memerlukan gulir horizontal. |
| KNF-02 | Kontrol dapat dioperasikan dengan papan ketik dan menyampaikan status yang relevan. | Periksa akses tab, fokus, label kontrol, status wishlist melalui `aria-pressed`, dan pengumuman status yang tersedia pada daftar. |
| KNF-03 | Kedua frontend mengikuti kontrak API dan bentuk data yang sama. | Kirim kueri yang identik dan bandingkan status HTTP, urutan ID, metadata pagination, serta respons ketika kueri tidak valid. |
| KNF-04 | Hasil katalog dapat diulang untuk data dan kueri yang sama. | Bandingkan urutan ID dan metadata dari permintaan berulang pada seed yang sama, termasuk ketika nilai pengurutan utama sama. |

Pengendalian eksperimen meliputi backend ElysiaJS, dataset utama 36 properti, aset, desain, stylesheet, dan alur penggunaan. Kedua frontend meminta enam kartu per halaman melalui kliennya. API tetap memiliki nilai bawaan 12 jika `limit` tidak dikirim. Jumlah data di basis data, jumlah yang dikirim dalam satu respons, dan jumlah yang terlihat setelah beberapa kali memuat halaman merupakan besaran yang berbeda.

Skenario utama mengacu pada konfigurasi pengambilan data penelitian. Versi workspace saat ini juga memiliki pemilih sumber katalog opsional dengan API terpisah; saat mereproduksi skenario utama, periksa bahwa API yang aktif menyajikan 36 properti. Pengaturan tambahan dan hasil teknis katalog sintetis 10.000 properti didokumentasikan terpisah. [Konfigurasi Vue](../apps/airbnb-vue-app/src/catalog.ts) · [Konfigurasi Svelte](../apps/airbnb-svelte-app/src/catalog.ts) · [Skenario katalog 10.000](skenario-tambahan-katalog-10k.md)

## 4.2 Perancangan prototipe dan artefak teknis

### 4.2.1 Diagram use case

**Gambar 4.1. Use case pengunjung katalog pada kedua prototipe.** Diagram Mermaid ini memakai simpul berbentuk kapsul untuk mewakili use case. Vue.js dan Svelte mengimplementasikan batas sistem yang sama.

```mermaid
flowchart LR
    visitor["Pengunjung katalog"]
    subgraph catalog["Sistem katalog properti"]
        browse(["Melihat katalog"])
        search(["Mencari properti"])
        filter(["Menyaring hasil"])
        sort(["Mengurutkan hasil"])
        more(["Memuat hasil berikutnya"])
        detail(["Melihat detail properti"])
        wish(["Menyimpan atau membatalkan simpan"])
    end
    visitor --- browse
    visitor --- search
    visitor --- filter
    visitor --- sort
    visitor --- more
    visitor --- detail
    visitor --- wish
```

| Use case | Prasyarat | Alur utama | Alur alternatif |
|---|---|---|---|
| UC-01 — Mencari, menyaring, dan mengurutkan | Katalog dapat dibuka. | Pengunjung mengisi kriteria atau memilih urutan, lalu menekan **Cari Properti**. Sistem memuat halaman 1 dan menampilkan hasil. | Kueri tanpa hasil menampilkan pesan kosong dan opsi reset. API menolak kueri seperti harga maksimum di bawah minimum. |
| UC-02 — Memuat batch berikutnya | Sudah ada hasil dan `hasMore` bernilai benar. | Pengunjung menekan **Muat lebih banyak**. Sistem meminta halaman berikutnya dan menambahkan batch tersebut. | Pada halaman terakhir tombol diganti dengan informasi bahwa semua properti telah ditampilkan. |
| UC-03 — Melihat detail dan mengubah status simpan | Properti ada pada daftar atau slug valid diketahui. | Pengunjung membuka detail, mengubah status wishlist, lalu kembali ke katalog. Status kartu mengikuti status terakhir. | Slug tidak dikenal memunculkan keadaan galat detail. |

### 4.2.2 Diagram arsitektur dan kontrak

**Gambar 4.2. Arsitektur frontend dan backend bersama.** Runtime lokal memakai Bun dengan SQLite dalam memori yang diisi migrasi dan seed katalog. Pada lingkungan Cloudflare, Worker menggunakan D1. Setiap jenis evaluasi membandingkan kedua frontend pada backend yang sama untuk kondisi tersebut.

```mermaid
flowchart LR
    user["Pengunjung"]
    vue["Prototipe A - Vue 3"]
    svelte["Prototipe B - Svelte 5"]
    api["API ElysiaJS"]
    service["Layanan katalog"]
    repo["Repositori katalog melalui Drizzle"]
    localDb[("SQLite lokal")]
    cloudDb[("Cloudflare D1")]
    user --> vue
    user --> svelte
    vue -->|"HTTP melalui klien Eden"| api
    svelte -->|"HTTP melalui klien Eden"| api
    api --> service --> repo
    repo -->|"Runtime lokal"| localDb
    repo -->|"Runtime Cloudflare"| cloudDb
```

| Endpoint | Tanggung jawab |
|---|---|
| `GET /properties` | Menerima pencarian, filter, sort, page, dan limit. Mengembalikan item daftar serta metadata atau galat kueri. |
| `GET /properties/:id` | Mengembalikan detail properti berdasarkan ID atau slug. Properti yang tidak ditemukan menghasilkan 404. |
| `GET /locations`, `GET /property-types`, `GET /amenities` | Menyediakan pilihan formulir dari data referensi bersama. |

Untuk wishlist, respons daftar dan detail membawa `isWishlisted` sebagai nilai awal. Toggle selanjutnya diproses di dalam frontend dan tidak memanggil endpoint mutasi. [Rute katalog](../apps/api/src/modules/property-catalog/index.ts) · [Repositori lokal](../apps/api/src/local-repository.ts) · [Runtime Cloudflare](../apps/api/src/cloudflare-app.ts)

### 4.2.3 Sequence diagram

**Gambar 4.3. Menerapkan pencarian, filter, atau sort.** Formulir menyimpan nilai sementara hingga pengguna mengirimkannya. Setelah diterapkan, daftar dimulai ulang dari halaman 1.

```mermaid
sequenceDiagram
    actor U as Pengunjung
    participant F as SearchFilters
    participant P as PropertyExplorer
    participant A as API dan layanan katalog
    participant R as Repositori katalog
    U->>F: Isi kriteria atau pilih urutan
    U->>F: Tekan Cari Properti
    F->>P: Kirim salinan kriteria
    P->>P: Simpan kriteria aktif dan perbarui URL
    P->>A: GET /properties dengan page=1 dan limit=6
    A->>A: Validasi parameter
    alt Kueri valid
        A->>R: getSnapshot()
        R-->>A: Data katalog dan referensi
        A->>A: Filter, urutkan, dan ambil potongan halaman
        A-->>P: data dan meta
        P-->>U: Ganti daftar atau tampilkan hasil kosong
    else Kueri tidak valid
        A-->>P: Galat validasi
        P-->>U: Tampilkan keadaan galat
    end
```

**Gambar 4.4. Memuat batch berikutnya.** Pemotongan hasil menjadi halaman dikerjakan di layanan katalog. Penambahan kartu dilakukan di frontend.

```mermaid
sequenceDiagram
    actor U as Pengunjung
    participant P as PropertyExplorer
    participant A as API katalog
    U->>P: Tekan Muat lebih banyak
    P->>P: Hitung halaman terakhir yang diterima + 1
    P->>A: GET /properties untuk halaman berikutnya
    A-->>P: Batch berikutnya dan meta
    P->>P: Tambahkan batch dan simpan metadata baru
    P-->>U: Perbarui daftar dan tombol berdasarkan hasMore
```

**Gambar 4.5. Membuka detail dan mengubah wishlist.** Status kartu dan detail dibaca dari state milik `PropertyExplorer`.

```mermaid
sequenceDiagram
    actor U as Pengunjung
    participant P as PropertyExplorer
    participant D as PropertyDetail
    participant A as API katalog
    U->>P: Pilih properti dari katalog
    P->>A: GET detail berdasarkan slug
    A-->>P: Detail dan status simpan awal
    P->>D: Tampilkan detail dengan status lokal
    U->>D: Tekan tombol simpan
    D->>P: Kirim ID properti
    P->>P: Balik status lokal untuk ID tersebut
    P-->>D: Status simpan terbaru
    U->>P: Kembali ke katalog
    P-->>U: Tampilkan kartu dengan status lokal terbaru
```

### 4.2.4 ERD katalog

**Gambar 4.6. Relasi tabel katalog berdasarkan skema Drizzle.** Diagram menampilkan kunci dan atribut yang berkaitan langsung dengan fitur. `property_amenities` memakai kunci primer gabungan. `wishlist_states` memiliki paling banyak satu baris untuk setiap properti dan menyediakan status awal.

```mermaid
erDiagram
    LOCATIONS ||--o{ PROPERTIES : memiliki
    PROPERTY_TYPES ||--o{ PROPERTIES : mengelompokkan
    HOSTS ||--o{ PROPERTIES : mengelola
    PROPERTIES ||--o{ PROPERTY_IMAGES : memiliki
    PROPERTIES ||--o{ PROPERTY_AMENITIES : menyediakan
    AMENITIES ||--o{ PROPERTY_AMENITIES : tercantum
    PROPERTIES ||--o| WISHLIST_STATES : memiliki_status_awal

    LOCATIONS {
        text id PK
        text city
        text province
        text display_name
    }
    PROPERTY_TYPES {
        text id PK
        text name
        text slug UK
    }
    HOSTS {
        text id PK
        text name
    }
    PROPERTIES {
        text id PK
        text slug UK
        text title
        text location_id FK
        text property_type_id FK
        text host_id FK
        integer price_per_night
        real rating
        integer max_guests
        integer bedrooms
        integer beds
        integer bathrooms
    }
    PROPERTY_IMAGES {
        text id PK
        text property_id FK
        text image_url
        integer sort_order
        integer is_cover
    }
    AMENITIES {
        text id PK
        text name UK
    }
    PROPERTY_AMENITIES {
        text property_id PK, FK
        text amenity_id PK, FK
    }
    WISHLIST_STATES {
        text property_id PK, FK
        integer is_wishlisted
    }
```

[Skema basis data](../packages/db/schemas/index.ts) · [Migrasi dan seed](../packages/db/README.md)

### 4.2.5 Class diagram konseptual

**Gambar 4.7. Struktur logis komponen dan kontrak katalog.** Diagram memakai notasi kelas untuk menunjukkan tanggung jawab dan ketergantungan. `PropertyExplorer`, `SearchFilters`, dan `PropertyGrid` adalah komponen. `CatalogService` mewakili fungsi modul `service.ts`. `PropertyCatalogRepository` merupakan antarmuka TypeScript. Notasi ini memodelkan struktur program yang menggunakan komponen, fungsi, dan tipe.

```mermaid
classDiagram
    class PropertyExplorer {
        +handleSearch(nextFilters)
        +loadProperties(reset)
        +openProperty(slug)
        +toggleWishlist(id)
    }
    class SearchFilters {
        +submit()
    }
    class PropertyGrid {
        +properties
        +wishlistStates
    }
    class PropertyDetailView {
        +property
        +wishlisted
    }
    class CatalogFilters {
        +search
        +sort
        +minPrice
        +maxPrice
        +guests
        +amenities
    }
    class CatalogService {
        +listProperties(repository, rawQuery)
        +getPropertyDetail(repository, identifier)
    }
    class PropertyCatalogRepository {
        <<interface>>
        +getSnapshot() Promise~PropertyCatalogSnapshot~
    }
    class PaginatedResponse {
        +data
        +meta
    }
    PropertyExplorer --> SearchFilters : menampilkan
    PropertyExplorer --> PropertyGrid : menampilkan
    PropertyExplorer --> PropertyDetailView : menampilkan
    SearchFilters ..> CatalogFilters : menyusun
    PropertyExplorer ..> CatalogFilters : menyimpan kueri
    PropertyExplorer ..> PaginatedResponse : membaca respons
    PropertyExplorer ..> CatalogService : melalui klien HTTP dan rute API
    CatalogService ..> PropertyCatalogRepository : bergantung pada
    CatalogService ..> PaginatedResponse : menghasilkan
```

### 4.2.6 Rancangan antarmuka

Halaman katalog memuat formulir pencarian dan filter, kontrol pengurutan, label jumlah hasil, kumpulan kartu, dan tombol pemuatan lanjutan. Halaman detail menyajikan informasi properti dan aksi untuk menyimpan atau kembali. Keduanya menjadi acuan tampilan yang setara bagi Vue.js dan Svelte.

| Artefak | Bagian yang dijelaskan |
|---|---|
| [Mockup katalog](skripsi/home.png) | Hierarki pencarian, hasil, dan kartu properti. |
| [Mockup detail](skripsi/detail.png) | Hierarki informasi properti dan penempatan aksi. |
| [Wireframe](wireframe/) | Rancangan awal katalog, filter lanjutan, dan detail. |
| [Stylesheet bersama](../packages/styles/styles.css) | Aturan tata letak dan tampilan yang digunakan lintas prototipe. |

## 4.3 Implementasi dan perbandingan kode Vue.js–Svelte

Cuplikan berikut diambil dari implementasi prototipe. Bagian yang berulang, seperti impor dan atribut tampilan, diringkas. Perbandingan berfokus pada cara kedua frontend menyimpan state, menangani input, dan merender hasil.

### 4.3.1 Sorting

**Vue.js — `SearchFilters.vue`**

```vue
<select v-model="draft.sort" :disabled="disabled" name="sort">
  <option v-for="option in SORT_OPTIONS" :key="option.value" :value="option.value">
    {{ option.label }}
  </option>
</select>
```

**Svelte — `SearchFilters.svelte`**

```svelte
<select bind:value={draft.sort} {disabled} name="sort">
  {#each SORT_OPTIONS as option (option.value)}
    <option value={option.value}>{option.label}</option>
  {/each}
</select>
```

Vue mengikat nilai pilihan dengan `v-model` dan merender opsi dengan `v-for`. Svelte memakai `bind:value` dan blok `{#each}`. Pada keduanya pilihan masih menjadi bagian dari draf sampai formulir dikirim. Klien meneruskan `sort` ke API, lalu `sortProperties()` mengurutkan hasil filter secara keseluruhan sebelum pagination. Untuk `recommended`, urutannya memprioritaskan favorit tamu, rating, jumlah ulasan, tanggal pembuatan terbaru, kemudian ID. [Formulir Vue](../apps/airbnb-vue-app/src/components/SearchFilters.vue) · [Formulir Svelte](../apps/airbnb-svelte-app/src/components/SearchFilters.svelte) · [Layanan katalog](../apps/api/src/modules/property-catalog/service.ts)

### 4.3.2 Pagination

**Vue.js — potongan `PropertyExplorer.vue`**

```ts
const pagination = shallowRef<PaginationMeta | null>(null);

// Di dalam loadProperties(reset)
const nextPage = reset ? 1 : (pagination.value?.page ?? 0) + 1;
// Setelah menyiapkan status pemuatan
const response = await fetchPropertyPage(filters.value, nextPage);
// Setelah memeriksa ID permintaan
pagination.value = response.meta;
```

**Svelte — potongan `PropertyExplorer.svelte`**

```ts
let pagination = $state.raw<PaginationMeta | null>(null);

// Di dalam loadProperties(reset)
const nextPage = reset ? 1 : (pagination?.page ?? 0) + 1;
// Setelah menyiapkan status pemuatan
const response = await fetchPropertyPage(filters, nextPage);
// Setelah memeriksa ID permintaan
pagination = response.meta;
```

Vue mengubah `.value` dari `shallowRef`, sedangkan Svelte menetapkan ulang variabel `$state.raw`. Klien kedua prototipe memakai `limit = 6`. Di API, repositori membaca snapshot ke memori. Layanan menyaring dan mengurutkannya sebelum memotong array dengan `slice(start, start + limit)`, dengan `start = (page - 1) * limit`. API menentukan `hasMore` dari perbandingan `page < totalPages`. [Reaktivitas Vue](https://vuejs.org/api/reactivity-advanced.html#shallowref) · [Reaktivitas Svelte](https://svelte.dev/docs/svelte/$state#$state.raw) · [Layanan katalog](../apps/api/src/modules/property-catalog/service.ts)

### 4.3.3 Filter

**Vue.js — `SearchFilters.vue` dan `PropertyExplorer.vue`**

```ts
// SearchFilters.vue
function submit(): void {
  emit("search", copyDraft());
}

// PropertyExplorer.vue
function handleSearch(nextFilters: CatalogFilters): void {
  filters.value = nextFilters;
  updateCatalogUrl(nextFilters);
  clearDetail();
  loadProperties(true);
}
```

**Svelte — `SearchFilters.svelte` dan `PropertyExplorer.svelte`**

```ts
// SearchFilters.svelte
function submit(event: SubmitEvent): void {
  event.preventDefault();
  search(copyDraft());
}

// PropertyExplorer.svelte
function handleSearch(nextFilters: CatalogFilters): void {
  filters = nextFilters;
  updateCatalogUrl(nextFilters);
  clearDetail();
  loadProperties(true);
}
```

Vue memakai `@submit.prevent` pada formulir dan meneruskan data dengan event `search`. Svelte menangani `onsubmit`, mencegah aksi bawaan form, lalu memanggil prop callback `search`. Kedua formulir menyalin draf termasuk array amenitas dan menormalkan nilai numerik menjadi string sebelum diteruskan. Backend memvalidasi rentang, lalu mencocokkan pencarian dan seluruh kriteria aktif. Field kosong tidak dimasukkan ke kueri klien. [Kontrak kueri Vue](../apps/airbnb-vue-app/src/catalog.ts) · [Kontrak kueri Svelte](../apps/airbnb-svelte-app/src/catalog.ts)

### 4.3.4 Wishlist

**Vue.js — `PropertyExplorer.vue`**

```ts
function toggleWishlist(id: string): void {
  const next = new Map(wishlistStates.value);
  next.set(id, !(next.get(id) ?? false));
  wishlistStates.value = next;
}
```

**Svelte — `PropertyExplorer.svelte`**

```ts
function toggleWishlist(id: string): void {
  wishlistStates = {
    ...wishlistStates,
    [id]: !(wishlistStates[id] ?? false),
  };
}
```

Vue mengganti referensi `Map` setelah membalik status suatu ID. Svelte mengganti referensi objek `Record<string, boolean>`. Kartu dan detail membaca state yang sama dari komponen induk. `mergeWishlist()` hanya memasukkan nilai dari API untuk ID yang belum ada di state lokal, sehingga navigasi dalam sesi tidak menghapus pilihan pengguna.

### 4.3.5 Load more

**Vue.js — potongan `PropertyExplorer.vue`**

```vue
<button v-if="pagination?.hasMore" :disabled="loadingList"
  type="button" @click="loadProperties(false)">
  {{ loadingList ? "Memuat\u2026" : "Muat lebih banyak" }}
</button>
```

```ts
properties.value = reset
  ? response.data
  : [...properties.value, ...response.data];
```

**Svelte — potongan `PropertyExplorer.svelte`**

```svelte
{#if pagination?.hasMore}
  <button disabled={loadingList} type="button"
    onclick={() => loadProperties(false)}>
    {loadingList ? "Memuat\u2026" : "Muat lebih banyak"}
  </button>
{/if}
```

```ts
properties = reset ? response.data : [...properties, ...response.data];
```

Vue memakai `v-if` dan `@click`, sedangkan Svelte memakai blok `{#if}` dan atribut `onclick`. Keduanya menggunakan kueri aktif, menambahkan batch bila `reset=false`, dan mengganti daftar saat kueri baru diterapkan. ID permintaan mencegah respons lama menimpa keadaan daftar setelah permintaan yang lebih baru dimulai. [Pengelola katalog Vue](../apps/airbnb-vue-app/src/components/PropertyExplorer.vue) · [Pengelola katalog Svelte](../apps/airbnb-svelte-app/src/components/PropertyExplorer.svelte)

### 4.3.6 Ringkasan titik perbandingan

| Fitur | Perbedaan implementasi yang diamati | Aturan yang sama |
|---|---|---|
| Sorting | `v-model` dan `v-for` berbanding `bind:value` dan `{#each}`. | Opsi, waktu penerapan pilihan, dan algoritme urut di API. |
| Pagination | `shallowRef` dan akses `.value` berbanding `$state.raw` dan penetapan langsung. | Halaman awal, ukuran batch frontend, dan metadata API. |
| Filter | Event komponen Vue berbanding callback prop Svelte. | Kriteria aktif, perpindahan ke halaman 1, dan validasi di API. |
| Wishlist | Salinan `Map` berbanding salinan objek. | Status lokal per ID untuk kartu dan detail. |
| Load more | `v-if`/`@click` berbanding `{#if}`/`onclick`. | Penambahan batch, status tombol, dan kondisi berhenti. |

Perbedaan tersebut menjelaskan cara implementasi pada prototipe. Pengukuran performa dan evaluasi pengalaman pengguna dibahas pada Bab V.

## 4.4 Rancangan kasus uji kesetaraan

Kasus uji dijalankan pada kondisi awal yang sama untuk A dan B. Untuk validasi daftar, gunakan API dengan seed 36 properti, samakan kueri, dan bandingkan urutan ID serta metadata. Untuk memeriksa wishlist, mulai dari sesi halaman yang baru dan pilih properti dengan status awal yang diketahui. Kolom bukti menunjukkan cakupan yang terlihat pada kode tes di workspace. Hasil aktual dan status lulus dicatat ketika kasus dijalankan.

| ID | Kebutuhan | Langkah dan data | Hasil yang diharapkan | Bukti atau tingkat uji |
|---|---|---|---|---|
| TC-01 | KF-01, KF-05 | Buka katalog tanpa filter pada API berisi 36 properti. | Enam kartu awal, 36 hasil, halaman 1 dari 6, dan tombol muat lanjutan terlihat. A/B mempunyai urutan ID yang sama. | Usulan uji browser. Tes API `GET /properties` yang ada memeriksa nilai bawaan API 12, sehingga skenario UI enam kartu perlu dicatat tersendiri. |
| TC-02 | KF-02, KF-09 | Masukkan `Bandung`, tekan **Cari Properti**, lalu bandingkan A/B. | Kueri `search=Bandung` terkirim pada halaman 1, tampil di URL, dan A/B memiliki urutan hasil yang sama. | Tes komponen A/B memeriksa pengiriman kueri dan URL; tes gabungan API memeriksa pencarian dengan kriteria lain. |
| TC-03 | KF-03, KF-05 | Isi harga Rp500.000–Rp1.500.000, tamu minimum 4, kamar tidur/tempat tidur/kamar mandi minimum 2, dan Wi-Fi. Terapkan filter. | Kriteria dikirim bersama pada halaman 1. Jika ada hasil, tiap properti memenuhi seluruh syarat; bila tidak ada, tampil keadaan hasil kosong. | Tes komponen A/B memeriksa payload; validasi isi respons untuk kombinasi ini dapat dilakukan di browser/API. |
| TC-04 | KF-03, KF-04 | Panggil API dengan `search=villa&type=villa&amenities=amenity_pool,wifi&sort=price_desc&page=1&limit=1`. | Dengan seed lokal, hasil pertama `prop_006`, total 2, `hasMore=true`. Semua amenitas wajib terpenuhi. | Tes integrasi API tersedia. |
| TC-05 | KF-04, KNF-04 | Terapkan masing-masing dari empat opsi urutan pada data dan filter yang sama. Periksa urutan lintas batch serta kondisi nilai utama yang sama. | Harga naik/turun dan rating turun mengikuti opsi. Urutan rekomendasi mengikuti aturan layanan. Jika harga/rating sama, urutan ID stabil. | Tes API mencakup contoh `price_desc` di TC-04; matriks empat opsi dan kasus seri merupakan usulan. |
| TC-06 | KF-05, KF-06 | Dari daftar tanpa filter, tekan **Muat lebih banyak** satu kali. | Permintaan halaman 2 memakai kueri yang sama dan menyisakan enam kartu pertama. Enam kartu berikutnya ditambahkan tanpa ID ganda pada data yang tetap. | Usulan uji browser A/B. |
| TC-07 | KF-05, KF-06 | Muat sampai halaman 6 pada katalog utama tanpa filter. | Jumlah kartu menjadi 36. `hasMore=false` dan tombol muat lanjutan tidak tersedia. | Usulan uji browser A/B. |
| TC-08 | KF-03, KF-04, KF-05 | Setelah halaman 2 dimuat, ubah filter atau sort lalu kirim formulir. | Permintaan kembali ke halaman 1; hasil kondisi lama diganti, bukan ditambahkan ke hasil baru. | Tes komponen mencakup pemanggilan halaman 1 setelah submit; skenario dari halaman 2 merupakan usulan uji browser. |
| TC-09 | KF-07, KF-08, KNF-02 | Pilih properti yang belum tersimpan, simpan dari kartu, buka detail, batalkan dari detail, lalu kembali ke katalog. | Tombol kartu berubah ke `aria-pressed=true`, detail membaca status yang sama, lalu kartu kembali ke `false` setelah batal. | Tes komponen A/B mencakup simpan pada kartu dan pengecekan status di detail; alur batal dan kembali merupakan usulan. |
| TC-10 | KF-08, KNF-03 | Ubah status simpan dan amati request jaringan, lalu lakukan reload penuh. | Aksi toggle tidak mengirim request mutasi. Setelah reload penuh, status diinisialisasi kembali dari nilai katalog. | Usulan uji browser A/B. |
| TC-11 | KF-07 | Buka URL detail dengan slug valid lalu coba slug yang tidak ada. | Slug valid menampilkan detail yang benar. Slug yang tidak ditemukan menghasilkan HTTP 404 dan keadaan galat detail pada UI. | Tes API detail, slug, dan 404 tersedia. Tes komponen mencakup tautan langsung untuk slug valid. |
| TC-12 | KF-09, KF-10 | Terapkan kata kunci yang tidak ada, lalu tekan **Reset filter**. | Kueri valid menampilkan keadaan kosong. Reset memulihkan parameter bawaan dan katalog dari halaman 1. | Usulan uji browser. Tes unit mencakup fungsi pembuatan parameter dan filter bawaan. |
| TC-13 | KF-03, KF-10, KNF-03 | Kirim `minPrice=100&maxPrice=50` ke API. | API mengembalikan 400 dan `BAD_REQUEST` dengan field `maxPrice`. Pada UI, verifikasi jalur galat sesuai respons yang diterima. | Tes integrasi API tersedia; tampilan galat A/B merupakan usulan uji browser. |
| TC-14 | KF-09 | Buka katalog dengan query string, terapkan kueri lain, lalu pakai navigasi Back. | Nilai formulir dan permintaan katalog mengikuti kueri pada URL yang dipulihkan, dengan halaman 1. | Tes komponen A/B memeriksa pembacaan URL dan `popstate`. |
| TC-15 | KNF-01, KNF-02 | Buka katalog dan detail pada viewport penelitian. Gunakan Tab dan keyboard untuk filter, simpan, dan kembali. | Kontrol dapat dijangkau, indikator fokus terlihat, dan perubahan status dapat dibaca dari elemen terkait. | Usulan uji manual/browser pada kedua prototipe. |

Sumber kasus uji yang sudah terdefinisi adalah [tes unit Vue](../apps/airbnb-vue-app/src/catalog.test.ts), [tes unit Svelte](../apps/airbnb-svelte-app/src/catalog.test.ts), [tes komponen Vue](../apps/airbnb-vue-app/src/components/property-explorer.test.ts), [tes komponen Svelte](../apps/airbnb-svelte-app/src/components/property-explorer.test.ts), dan [tes integrasi API](../apps/api/test/property-catalog.test.ts). Skrip [Playwright INP](../tests/performance/inp/inp.spec.ts) merupakan bukti adanya skenario interaksi otomatis untuk pengukuran responsivitas. Cakupannya tidak membuktikan seluruh kasus kesetaraan pada tabel.

## 4.5 Dokumen dan pembahasan SDLC

Tahapan berikut mengurutkan artefak pengembangan yang perlu dibahas. Nama model SDLC dan kronologi pengembangan perlu didukung oleh bukti proses proyek, misalnya riwayat perubahan atau catatan iterasi.

| Tahap | Artefak yang dibahas | Bukti dan penempatan |
|---|---|---|
| Inisiasi dan penetapan lingkup | Tujuan *test bed*, aktor, batas fitur, daftar kontrol eksperimen. | Ringkasan kebutuhan dan ruang lingkup di Bab IV. Rancangan eksperimen umum tetap dijelaskan pada metodologi penelitian. |
| Analisis kebutuhan | Daftar kebutuhan fungsional/nonfungsional, kriteria penerimaan, spesifikasi use case. | Tabel KF/KNF dan UC di Subbab 4.1–4.2. ID dihubungkan ke kasus uji. |
| Perancangan | Diagram use case, arsitektur, sequence, ERD, class konseptual, kontrak API, wireframe, dan mockup. | Diagram dan keputusan desain utama di Bab IV; rincian atribut, kontrak respons, dan gambar pendukung dapat masuk lampiran. |
| Implementasi | Struktur modul, perbandingan cuplikan Vue/Svelte, mekanisme reaktivitas, jalur query, repositori, migrasi, dan seed. | Sajikan cuplikan yang menjawab cara fitur diwujudkan. Berkas kode lengkap di repositori atau lampiran. |
| Verifikasi kesetaraan | Matriks kasus uji, fixture/seed, prasyarat, hasil yang diharapkan, serta pemetaan ke kebutuhan. | Rancangan verifikasi di Bab IV. Simpan tanggal, versi build, hasil aktual A/B, status, dan bukti eksekusi untuk Bab V atau lampiran. |
| Penyiapan lingkungan uji | Versi framework dan dependensi dari lockfile, identitas revisi, konfigurasi build, asal API/seed, dan daftar kondisi yang disamakan. | Ringkas konfigurasi aplikasi di Bab IV. Lingkungan dan prosedur pengujian per jenis evaluasi dibahas dengan hasilnya di Bab V. |
| Evaluasi dan pelaporan | Lighthouse, hasil UEQ, analisis video Think Aloud dari 20 responden, dan sintesis temuan. | Bab V memuat pengujian, evaluasi, dan analisis. Bab VI menyampaikan kesimpulan penelitian. |
| Pemeliharaan dan perubahan | Catatan perbaikan, perubahan kontrak atau data, dan pemeriksaan ulang jika perubahan memengaruhi kesetaraan. | Sebutkan hanya riwayat yang relevan dan dapat dibuktikan. Simpan log versi atau daftar perubahan di repositori. |

### 4.5.1 Bahan migrasi dari naskah saat ini

Bagian persiapan dan pengembangan prototipe di [Bab III saat ini](../apps/skripsi-exel/bab3.tex) sudah memuat arsitektur, struktur tabel, rancangan UI, spesifikasi fitur, dan perbandingan implementasi. Gunakan bagian tersebut sebagai bahan Bab IV dan cocokkan dengan kode, terutama lokasi eksekusi filter, sorting, dan pagination. Pindahkan hasil pengujian dan pembahasan dari [Bab IV lama](../apps/skripsi-exel/bab4.tex) serta [Bab V lama](../apps/skripsi-exel/bab5.tex) ke Bab V baru. Saat melakukan pemindahan, perbarui rujukan silang, penomoran, dan sistematika Bab I. [Catatan bimbingan](catatan-bimbingan-2026-12-10.md)
