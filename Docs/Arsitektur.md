## Bagian 2: Arsitektur Sistem & Teknis PWA

### 2.1 Tech Stack

* **Frontend Core:** HTML5 Semantik, CSS3, Vanilla JavaScript (ES6 Modules).

* **UI Framework:** Tailwind CSS (dikompilasi lokal menjadi `assets/css/output.css` tanpa CDN).

* **Iconography:** Lucide Icons (SVG inline/lokal agar tidak gagal render saat *offline*).

* **Client-Side Database:** IndexedDB (dikelola menggunakan library lokal `dexie.min.js`) untuk data terstruktur & `LocalStorage` untuk preferensi tema/filter.

* **PWA Core:** `manifest.json` dan `sw.js` (Service Worker Native).

* **Hosting:** Cloudflare Pages / Vercel (Wajib HTTPS).

### 2.2 Struktur Direktori Proyek

Struktur ini dirancang modular agar mudah dipelihara dan didokumentasikan pada Bab Implementasi (SDLC Tahap 4):

```
sikampus-pwa/
├── index.html                  # Halaman utama (Single Page / Multi-view container)
├── manifest.json               # Konfigurasi identitas & ikon PWA
├── sw.js                       # Service Worker (Lifecycle & Caching Strategy)
├── data/
│   └── announcements.json      # Simulasi API/Konten dinamis pengumuman kampus
└── assets/
    ├── css/
    │   └── output.css          # Hasil kompilasi Tailwind CSS lokal
    ├── js/
    │   ├── app.js              # Entry point, registrasi SW, & navigasi bottom-bar
    │   ├── db.js               # Konfigurasi IndexedDB (Dexie.js) & operasi CRUD
    │   ├── api.js              # Fetcher data announcements.json
    │   └── ui.js               # Manipulasi DOM & rendering komponen
    ├── lib/
    │   └── dexie.min.js        # Library wrapper IndexedDB lokal
    └── icons/
        ├── icon-192x192.png    # Ikon standar PWA
        └── icon-512x512.png    # Ikon splash screen & maskable

```

### 2.3 Skema Penyimpanan Data Sisi Klien (IndexedDB Schema)

Database lokal bernama `SiKampusDB` menggunakan **Dexie.js** dengan tiga *object stores* (tabel):

1. **Tabel `schedules` (Jadwal Kuliah)**

   * `++id` (Primary Key, Auto-increment)

   * `day` (Index: Senin, Selasa, dst.)

   * `courseName` (String)

   * `timeStart` (String, format `HH:MM`)

   * `timeEnd` (String, format `HH:MM`)

   * `room` (String)

   * `lecturer` (String)

2. **Tabel `tasks` (Daftar Tugas)**

   * `++id` (Primary Key, Auto-increment)

   * `title` (String)

   * `courseName` (String)

   * `dueDate` (Index, format `YYYY-MM-DD`)

   * `isCompleted` (Boolean: `0` atau `1`)

3. **Tabel `bookmarks` (Pengumuman Tersimpan)**

   * `id` (Primary Key, sesuai ID dari `announcements.json`)

   * `title` (String)

   * `category` (String)

   * `date` (String)

   * `content` (String)

### 2.4 Strategi Caching Service Worker (`sw.js`)

Aplikasi menerapkan strategi *hybrid caching* untuk menyeimbangkan kecepatan muat dan pembaruan informasi:

* **Cache-First (Untuk App Shell & Aset Statis):**

  * **Target:** `index.html`, `manifest.json`, `output.css`, seluruh file di `/assets/js/`, `/assets/lib/`, dan `/assets/icons/`.

  * **Mekanisme:** Seluruh aset ini di-*precache* saat event `install`. Ketika diminta oleh browser, Service Worker langsung mengambilnya dari Cache Storage tanpa menyentuh jaringan.

* **Network-First with Cache Fallback (Untuk Konten Dinamis):**

  * **Target:** `/data/announcements.json`.

  * **Mekanisme:** Service Worker mencoba mengambil data terbaru dari jaringan terlebih dahulu agar mahasiswa mendapat pengumuman terkini. Jika berhasil, respons disimpan ke cache dinamis (`sikampus-dynamic-v1`) dan dikirim ke UI. Jika perangkat *offline*, Service Worker otomatis menyajikan versi terakhir yang tersimpan di cache dinamis.





```
