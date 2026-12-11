### 3.1 Alur Pengguna (User Flow)

[Buka Aplikasi] 
       │
       ▼
[Cek Status Jaringan & Registrasi Service Worker]
       │
       ├──► (Jika Online) ──► Fetch announcements.json terbaru ──► Update Cache Dinamis
       └──► (Jika Offline) ──► Muat App Shell dari Cache Statis & Pengumuman dari Cache Dinamis
       │
       ▼
[Tampil Layar Utama: Jadwal Hari Ini & Ringkasan Tugas]
       │
       ├──► Tab 1: Jadwal ──► Filter Hari ──► Tambah/Hapus Jadwal (Simpan ke IndexedDB)
       ├──► Tab 2: Info Kampus ──► Cari/Filter Pengumuman ──► Klik Bookmark (Simpan ke IndexedDB)
       ├──► Tab 3: Tugas ──► Tambah Tugas Baru ──► Centang Selesai (Update IndexedDB)
       └──► Tab 4: Direktori ──► Pilih Kontak Layanan ──► Salin Nomor / Buka WhatsApp

```

### 3.2 Siklus Hidup Service Worker (Technical Workflow)

1. **Tahap Registrasi (`app.js`):**

   * Saat halaman selesai dimuat (`window.load`), `app.js` mengecek dukungan `'serviceWorker' in navigator` dan mendaftarkan `/sw.js`.

2. **Tahap Instalasi (`install` event di `sw.js`):**

   * Membuka cache statis bernama `sikampus-static-v1`.

   * Menambahkan seluruh daftar aset inti (*App Shell*) ke dalam cache menggunakan `cache.addAll()`.

   * Memanggil `self.skipWaiting()` agar Service Worker baru segera aktif tanpa menunggu tab ditutup.

3. **Tahap Aktivasi (`activate` event di `sw.js`):**

   * Memindai seluruh nama cache yang ada di browser.

   * Menghapus cache versi lama yang namanya tidak cocok dengan `sikampus-static-v1` atau `sikampus-dynamic-v1` (mencegah *stale cache*).

   * Memanggil `self.clients.claim()` agar Service Worker langsung mengendalikan halaman aktif.

4. **Tahap Intersepsi Permintaan (`fetch` event di `sw.js`):**

   * Memeriksa URL permintaan (`event.request.url`).

   * Jika URL mengarah ke `announcements.json`, jalankan fungsi `networkFirst()`.

   * Jika URL mengarah ke aset lokal lainnya, jalankan fungsi `cacheFirst()`.

## Bagian 4: Peta Rencana Pengembangan (SDLC Roadmap)

Gunakan daftar periksa (*checklist*) berikut untuk menyelaraskan kode program dengan laporan akhir tugas kelompok:

* \[ \] **Tahap 1 (Planning):** Finalisasi pembagian tugas kelompok (UI/UX, Logic & IndexedDB, PWA & Service Worker, Dokumentasi Laporan).

* \[ \] **Tahap 2 (Requirement Analysis):** Salin bagian PRD di atas ke Bab 2 Laporan beserta diagram *User Flow*.

* \[ \] **Tahap 3 (System Design):** Buat *wireframe* 4 layar utama (*Jadwal, Pengumuman, Tugas, Direktori*) menggunakan Figma/Excalidraw untuk dilampirkan di Bab 3 Laporan.

* \[ \] **Tahap 4 (Development):** Bangun kerangka direktori, kompilasi Tailwind CSS lokal, implementasi Dexie.js, dan tulis `manifest.json` serta `sw.js`. Isi `announcements.json` dan data awal jadwal dengan data kampus yang realistis.

* \[ \] **Tahap 5 (Testing - Tambahan Wajib):** Uji aplikasi di Google Chrome DevTools (tab *Application* & *Lighthouse*). Pastikan skor PWA hijau, uji centang mode *Offline* pada tab *Network*, dan ambil tangkapan layar (*screenshot*) untuk bukti laporan.

* \[ \] **Tahap 6 (Deployment - Tambahan Wajib):** Push kode ke GitHub, hubungkan ke Vercel/Cloudflare Pages untuk mendapatkan URL HTTPS, lalu instal aplikasi di smartphone Android/iOS dan dokumentasikan hasilnya.