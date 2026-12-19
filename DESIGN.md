# DESIGN — PokéDex Manager

## Masalah dan pengguna
- **Masalah yang ingin saya selesaikan:** Sulitnya melacak, mengelola, dan mengelompokkan daftar koleksi Pokémon secara personal sekaligus melihat ringkasan statistik komposisi tipe/status tangkapan dalam satu tempat.
- **Pengguna utama:** Penggemar Pokémon, kolektor kartu/gim, dan pemain kasual yang ingin mencatat serta mengatur tim atau daftar tangkapan mereka.
- **Aksi utama pengguna:** Mengimpor data dasar 20 Pokémon pertama dari PokéAPI, menambah Pokémon baru secara manual, mencari berdasarkan nama, memfilter berdasarkan tipe atau status tangkapan, mengedit status/catatan, menghapus item, serta memantau statistik koleksi melalui grafik.

## Fitur
- **Fitur wajib yang akan saya buat:**
  - **Dashboard & Statistik:** Menampilkan 3 kartu ringkasan (Total Pokémon, Jumlah Status "Caught", Rata-rata Base Experience) dan 1 grafik batang (distribusi Pokémon berdasarkan Tipe utama) yang diperbarui secara *real-time* saat data berubah.
  - **Daftar Dinamis & Read:** Menampilkan seluruh Pokémon menggunakan `.map()` dengan `id` stabil sebagai `key`, serta halaman detail lengkap saat kartu diklik.
  - **Search & Filter:** Pencarian langsung berdasarkan nama Pokémon dan filter berdasarkan Tipe (Grass, Fire, Water, dll.) atau Status (Caught / Wishlist).
  - **CRUD & Validasi Form:** Tambah Pokémon baru, edit detail/status, dan hapus item dengan konfirmasi `window.confirm()`. Form dilengkapi validasi wajib (nama tidak boleh kosong, tinggi/berat harus angka positif, tipe wajib dipilih) dengan pesan error yang jelas.
  - **Integrasi API (20 Detail URL):** Menggunakan `fetch()` di dalam `useEffect` untuk mengambil daftar utama dari `https://pokeapi.co/api/v2/pokemon/` (limit 20), lalu melakukan *parallel fetch* (`Promise.all`) ke masing-masing 20 URL detail (`results[i].url`) agar seluruh atribut (gambar, tipe, tinggi, berat, *stats*, *abilities*) masuk ke dalam aplikasi. Dilengkapi status *loading*, sukses, dan pesan *error* jika gagal.
  - **Persistensi Data & Custom Hook:** Menyimpan perubahan data ke `localStorage` melalui *custom hook* `useLocalStorage` sehingga data tetap bertahan setelah halaman di-refresh.
  - **Routing & Responsif:** Navigasi multi-halaman dengan indikator tautan aktif, rute dinamis `/explore/:id`, halaman 404 untuk URL acak, serta tata letak responsif untuk ponsel dan desktop.
- **Fitur unik pilihan saya:** **Team Power & Type Synergy Simulator (Kalkulator Kekuatan Tim)** — Pengguna dapat menandai hingga 6 Pokémon sebagai "Active Team", lalu aplikasi secara otomatis menghitung total skor tempur (*Total Base Stats*) dan mendeteksi kelemahan/keunggulan elemen tim secara instan.
- **Tambahan jika semua fitur wajib sudah lolos uji:** Fitur ekspor/impor koleksi ke file JSON dan tombol *Reset to Default API Data* untuk mengembalikan 20 data awal dari PokéAPI.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| `/` | Dashboard ringkasan (3 kartu metrik utama, 1 grafik distribusi tipe, dan ringkasan Active Team). | Melihat statistik koleksi terkini dan mengeklik pintasan menuju eksplorasi atau tambah data. |
| `/explore` | Daftar kartu Pokémon, kolom pencarian nama, dropdown filter tipe & status, indikator loading/error API. | Mencari Pokémon, memfilter daftar, menandai anggota tim (fitur unik), atau mengeklik kartu untuk melihat detail. |
| `/explore/:id` | Halaman detail satu Pokémon (sprite HD, tipe, tinggi, berat, *abilities*, statistik HP/Attack/Defense, status tangkapan). | Melihat informasi lengkap, mengklik tombol Edit, atau menghapus Pokémon dari daftar. |
| `/manage` | Formulir tambah/edit Pokémon dengan validasi input, serta tabel ringkas manajemen cepat. | Menambah Pokémon baru, mengubah data/status Pokémon yang ada, dan menyimpan ke `localStorage`. |
| `/about` | Informasi tujuan aplikasi, kredit sumber data PokéAPI, dan panduan penggunaan fitur unik. | Membaca dokumentasi singkat aplikasi dan melakukan reset data awal jika diperlukan. |
| `*` | Halaman peringatan 404 (Halaman tidak ditemukan). | Mengeklik tombol "Kembali ke Dashboard" saat mengakses URL yang salah. |

**Alur utama:** Buka `/explore` (otomatis *fetch* 20 URL detail PokéAPI saat pertama kali kosong) → cari/filter Pokémon → buka detail `/explore/:id` → buka `/manage` untuk menambah atau mengedit Pokémon → lihat perubahan angka dan grafik di `/` → *refresh* browser untuk memastikan data tersimpan.

## Sketsa tampilan
- **Desktop:** Navbar horizontal tetap di bagian atas (logo di kiri, menu navigasi aktif di kanan). Halaman `/` menampilkan 3 kartu statistik sejajar (grid 3 kolom) di atas dan grafik di bawahnya. Halaman `/explore` menampilkan bar pencarian & filter di atas, diikuti grid 4 kolom kartu Pokémon. Halaman `/manage` menggunakan tata letak 2 kolom (form di kiri, pratinjau kartu di kanan).
- **Mobile:** Navbar berubah menjadi menu hamburger atau bilah navigasi bawah yang ringkas. Kartu statistik tersusun 1 kolom vertikal. Daftar Pokémon tersusun 1–2 kolom dengan tombol aksi penuh selebar layar (*full-width*) agar mudah ditekan ibu jari.
- **Gaya:** Tema *Modern Pokédex* dengan warna utama Merah Pokéball (`#EF4444`), Biru Elektrik (`#3B82F6`), latar abu-abu terang (`#F8FAFC`), kartu putih bersih dengan bayangan halus, serta tipografi sans-serif modern (`Plus Jakarta Sans` atau `Inter`).
- **Kondisi UI:**
  - *Daftar kosong:* Menampilkan ilustrasi Pokéball redup dengan pesan "Belum ada Pokémon yang cocok" dan tombol reset filter.
  - *Input invalid:* Bingkai input berubah merah dengan teks peringatan spesifik di bawah kolom terkait (mis. "Nama Pokémon wajib diisi minimal 3 karakter").
  - *API loading/error:* *Skeleton loader* berbentuk kartu saat mengambil 20 URL detail, dan banner peringatan merah dengan tombol "Coba Lagi" jika jaringan gagal.

## Model data
- **Nama entitas utama:** `PokemonItem`
- **Field dan tipe data:**
  - `id`: `number` (ID unik dari API atau timestamp untuk item baru)
  - `name`: `string` (nama Pokémon)
  - `types`: `string[]` (array tipe elemen, misal `["grass", "poison"]`)
  - `sprite`: `string` (URL gambar resmi dari `sprites.other['official-artwork'].front_default`)
  - `height`: `number` (tinggi dalam desimeter)
  - `weight`: `number` (berat dalam hektogram)
  - `baseExperience`: `number` (poin pengalaman dasar)
  - `abilities`: `string[]` (daftar nama kemampuan dari endpoint detail)
  - `stats`: `{ hp: number, attack: number, defense: number, speed: number }` (statistik tempur dari endpoint detail)
  - `status`: `'caught' | 'wishlist'` (status kepemilikan pengguna)
  - `isTeamMember`: `boolean` (penanda untuk fitur unik Active Team)
  - `notes`: `string` (catatan pribadi pengguna)
- **Contoh satu item:**
  ```json
  {
    "id": 1,
    "name": "bulbasaur",
    "types": ["grass", "poison"],
    "sprite": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
    "height": 7,
    "weight": 69,
    "baseExperience": 64,
    "abilities": ["overgrow", "chlorophyll"],
    "stats": { "hp": 45, "attack": 49, "defense": 49, "speed": 45 },
    "status": "caught",
    "isTeamMember": true,
    "notes": "Starter favorit tipe rumput"
  }
  ```
- **Sumber data awal:** Endpoint utama `https://pokeapi.co/api/v2/pokemon?limit=20` yang menghasilkan 20 objek `{ name, url }`, kemudian ke-20 `url` tersebut di-*fetch* seluruhnya menggunakan `Promise.all` untuk mengisi seluruh *field* di atas.
- **Key localStorage:** `"pokedex_manager_items_v1"`
- **API baca-saja dan lokasi tampilannya:** PokéAPI (`https://pokeapi.co/api/v2/pokemon/` beserta 20 sub-URL detailnya) dimuat pada halaman `/explore` (dan inisialisasi awal state global), lalu datanya ditampilkan di kartu daftar `/explore`, halaman detail `/explore/:id`, serta diolah menjadi grafik dan metrik di `/`.

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| `Navbar` | Menampilkan tautan navigasi dengan status aktif (`NavLink`) dan menu responsif mobile. | `totalCount` |
| `StatsDashboard` | Menampilkan 3 kartu ringkasan angka dan 1 grafik batang distribusi tipe Pokémon. | `items` |
| `TeamSynergyCard` | Menampilkan komponen fitur unik (maksimal 6 anggota tim, total skor tempur, dan ringkasan elemen). | `items`, `onToggleTeam` |
| `SearchFilterBar` | Menyediakan input pencarian teks, dropdown filter tipe, dan filter status. | `searchQuery`, `onSearchChange`, `selectedType`, `onTypeChange`, `selectedStatus`, `onStatusChange` |
| `PokemonCard` | Merender satu kartu Pokémon di daftar, tombol detail, tombol toggle tim, dan tombol hapus. | `pokemon`, `onDelete`, `onToggleTeam` |
| `PokemonDetail` | Menampilkan seluruh informasi lengkap dari hasil *fetch* 20 URL (stats, abilities, fisik) berdasarkan `:id`. | `items`, `onDelete` |
| `PokemonForm` | Menangani form tambah dan edit Pokémon lengkap dengan validasi input dan pesan error. | `initialData`, `onSave`, `onCancel` |
| `StatusBanner` | Menampilkan indikator *loading* atau pesan *error* beserta tombol muat ulang saat *fetch* API. | `isLoading`, `error`, `onRetry` |

- **Pemilik state daftar:** Komponen induk `App.jsx` (menggunakan *custom hook* `useLocalStorage` sehingga state daftar dapat dibagikan ke seluruh rute `/`, `/explore`, `/explore/:id`, dan `/manage`).
- **Setelah form disimpan:** State daftar di `App.jsx` diperbarui (menambah objek baru dengan ID unik atau memperbarui objek berdasarkan `id`), otomatis tersimpan ke `localStorage`, dan pengguna diarahkan kembali ke `/explore` atau `/explore/:id`.
- **Hook yang dipakai:** `useState`, `useEffect`, `useMemo` (untuk optimasi filter & kalkulasi statistik), `useParams`, `useNavigate` (dari `react-router-dom`), serta custom hook `useLocalStorage` dan `usePokemonFetcher`.
- **Angka ringkasan dan grafik dihitung dari:** Array state `items` utama yang tersimpan di `App.jsx` (secara otomatis menghitung ulang jumlah total, jumlah `status === 'caught'`, rata-rata `baseExperience`, dan frekuensi kemunculan tiap elemen di `types` untuk data grafik).

## Kriteria selesai
- [ ] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [ ] Perubahan tetap ada setelah refresh.
- [ ] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [ ] Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
- [ ] Tampilan ponsel dan desktop sudah diuji.