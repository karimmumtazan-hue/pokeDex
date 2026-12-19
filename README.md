# PokéDex Manager

PokéDex Manager adalah aplikasi web untuk membantu penggemar Pokémon, kolektor kartu/gim, dan pemain kasual melacak, mengelola, serta mengelompokkan daftar koleksi Pokémon secara personal sekaligus memantau ringkasan statistik tipe, status tangkapan, dan sinergi tim dalam satu tempat.

## Tautan Demo & Screenshot

- **Demo Live:** _(isi tautan Vercel/Netlify setelah deploy)_
- **Slide Presentasi:** _(isi tautan Google Slides / PowerPoint setelah dibuat)_
- **Rekaman Demo (Jam.dev):** _(isi tautan rekaman setelah dibuat)_

> Tambahkan cuplikan layar halaman Dashboard, Explore, dan Detail di sini setelah aplikasi di-deploy.

## Fitur

### Fitur Wajib
- **Dashboard & Statistik:** 3 kartu ringkasan (Total Pokémon, Jumlah Status "Caught", Rata-rata Base Experience) serta grafik batang distribusi Pokémon berdasarkan tipe utama yang diperbarui secara *real-time*.
- **Daftar Dinamis & Halaman Detail:** Menampilkan daftar kartu Pokémon dengan ID stabil, serta halaman detail lengkap (`/explore/:id`) yang memuat sprite HD, tipe, tinggi, berat, *abilities*, dan statistik tempur.
- **Pencarian & Filter:** Pencarian nama secara langsung, filter berdasarkan tipe elemen dan status (`caught` / `wishlist`), serta tombol reset filter.
- **CRUD & Validasi Form:** Tambah Pokémon baru, edit detail/status, dan hapus item dengan konfirmasi `window.confirm()`. Form dilengkapi validasi input dengan pesan error spesifik.
- **Integrasi PokéAPI (20 Detail URL):** Mengambil daftar 20 Pokémon pertama dari `https://pokeapi.co/api/v2/pokemon?limit=20` lalu melakukan *parallel fetch* (`Promise.all`) ke 20 URL detailnya, lengkap dengan *skeleton loader* dan banner error dengan tombol **Coba Lagi**.
- **Persistensi `localStorage`:** Data koleksi tersimpan otomatis di browser melalui *custom hook* `useLocalStorage` sehingga tetap bertahan setelah *refresh*.
- **Routing & Responsif:** Navigasi multi-halaman (`/`, `/explore`, `/explore/:id`, `/manage`, `/about`, dan `*` untuk 404) dengan tampilan responsif untuk ponsel (menu hamburger) maupun desktop.

### Fitur Unik
- **Team Power & Type Synergy Simulator:** Pengguna dapat menandai hingga 6 Pokémon sebagai **Active Team** untuk menghitung **Total Team Power** dan menganalisis kelemahan serta ketahanan tipe elemen tim secara otomatis.

### Fitur Tambahan (Bonus)
- **Ekspor & Impor Koleksi JSON:** Mencadangkan koleksi ke file `.json` (`pokedex-backup-YYYY-MM-DD.json`) dan memulihkannya dengan validasi skema, batas ukuran/jumlah item, pengecekan ID duplikat, dan konfirmasi sebelum menimpa data.
- **Reset to Default API Data:** Mengembalikan koleksi ke 20 data awal dari PokéAPI melalui halaman `/about`.

## Teknologi

- **React 19** — UI berbasis komponen dan *hooks*
- **Vite** — *Build tool* dan *dev server*
- **Tailwind CSS v4** — *Utility-first styling* responsif
- **React Router DOM** — Navigasi multi-halaman dan rute dinamis
- **Chart.js** — Grafik batang distribusi tipe Pokémon

## Cara Menjalankan di Lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan perintah berikut di folder proyek:

```bash
npm install
npm run dev
```

Perintah lain yang tersedia:

```bash
npm run build    # Membuat build produksi di folder dist/
npm run preview  # Menjalankan pratinjau hasil build produksi
npm run lint     # Memeriksa kualitas kode dengan ESLint
```

## Struktur Folder

```text
pokemon-list/
├── public/
│   └── _redirects              # Aturan rewrite SPA untuk Netlify
├── src/
│   ├── components/             # Komponen UI (Navbar, PokemonCard, PokemonForm, StatsDashboard, TeamSynergyCard, dll.)
│   ├── hooks/
│   │   ├── useLocalStorage.js  # Sinkronisasi state dengan localStorage
│   │   └── usePokemonFetcher.js# Fetch 20 detail PokéAPI, retry, reset, dan markSeeded
│   ├── pages/                  # Halaman rute (Dashboard, Explore, PokemonDetail, Manage, About, NotFound)
│   ├── utils/                  # Helper format, tipe Pokémon, kalkulasi tim, typeChart, dan backup JSON
│   ├── App.jsx                 # Pemilik state utama koleksi dan konfigurasi rute
│   ├── index.css               # Konfigurasi Tailwind CSS
│   └── main.jsx                # Entry point React & BrowserRouter
├── DESIGN.md                   # Dokumen rancangan aplikasi
├── index.html
├── package.json
├── vercel.json                 # Aturan rewrite SPA untuk Vercel
└── vite.config.js
```

## Model Data & Penyimpanan

Entitas utama `PokemonItem` disimpan dalam array pada `localStorage` dengan key **`pokedex_manager_items_v1`**:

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

## Keputusan Desain Penting

- **Key penanda `seeded` (`pokedex_manager_seeded_v1`):** Membedakan kondisi "pengguna baru yang belum pernah mengambil data API" dengan "pengguna yang sengaja menghapus seluruh koleksinya", sehingga daftar yang dikosongkan pengguna tidak otomatis terisi ulang oleh API saat *refresh*.
- **Grafik memakai tipe utama:** Grafik distribusi pada Dashboard menghitung tipe pertama (`types[0]`) dari setiap Pokémon agar total batang tetap konsisten dengan jumlah koleksi dan mudah dibaca.
- **Total Team Power:** Dihitung dari penjumlahan 4 statistik inti (`hp + attack + defense + speed`) seluruh anggota Active Team (maksimal 6 anggota).

## Kredit & Disclaimer

Data awal dan sprite Pokémon diambil dari [PokéAPI](https://pokeapi.co/). Pokémon serta seluruh nama dan aset terkait adalah merek dagang milik Nintendo, Game Freak, dan The Pokémon Company. Proyek ini dibuat untuk tujuan pembelajaran dan tidak berafiliasi dengan pihak-pihak tersebut.

## Batasan yang Diketahui

- Data awal dari PokéAPI dibatasi hanya 20 Pokémon pertama.
- Seluruh data disimpan secara lokal di `localStorage` pada satu browser dan satu domain; gunakan fitur **Ekspor Koleksi (JSON)** di halaman `/about` untuk memindahkan atau mencadangkan data.
