# JADIVA — Portal Informasi & Jadwal Akademik (PWA)

**JADIVA** adalah aplikasi web progresif (*Progressive Web App*) mobile-first untuk mahasiswa STIKOM Poltek Cirebon yang menyajikan jadwal perkuliahan, papan pengumuman kampus, manajemen tugas kuliah, dan direktori kontak layanan dalam satu antarmuka ringan. Aplikasi ini dibuat agar mahasiswa dapat mengakses informasi akademik dan catatan tugas dengan cepat serta tetap berfungsi penuh saat perangkat berada dalam kondisi luring (*offline*).

---

## Fitur Proyek

- **Beranda (Ringkasan Harian):** Menampilkan kartu jadwal kuliah hari ini secara dinamis dari IndexedDB, 2 pengumuman terbaru dengan tombol bookmark, serta daftar tugas mendekati tenggat.
- **Jadwal Perkuliahan:** Filter hari (`Semua`, `Senin`–`Sabtu`), tampilan *timeline* dengan indikator mata kuliah aktif, tambah dan hapus jadwal lokal (tersimpan di IndexedDB `SiKampusDB`), serta tombol **Simpan Offline**.
- **Manajemen Tugas & Tersimpan:** Tambah tugas kuliah (judul, mata kuliah, tenggat berformat lengkap Bahasa Indonesia, prioritas), filter status tugas (`Semua` / `Belum Selesai` / `Selesai`), checklist penyelesaian, hapus tugas, serta tab **Tersimpan** untuk membaca pengumuman yang telah di-bookmark secara luring.
- **Info Kampus (Papan Pengumuman & Direktori Kontak Cepat):** Pencarian *real-time* yang memfilter pengumuman dan layanan kontak sekaligus, chip filter kategori (`Semua`, `Akademik`, `Kemahasiswaan`, `Beasiswa`, `Kontak`), tombol bookmark luring, serta modal aksi cepat (**Telepon Langsung**, **Buka WhatsApp**, **Salin Email**, dan **Salin Nomor**).
- **Kemampuan PWA & Notifikasi Lokal:**
  - *Installable* sebagai aplikasi *standalone* melalui `manifest.json` dan tombol **Install Aplikasi** (`beforeinstallprompt` / `appinstalled`).
  - *Service Worker* (`sw.js`, cache `jadiva-v1`) dengan strategi **Cache-First** untuk App Shell/aset statis, **Network-First** (fallback cache) untuk folder `data/`, serta *auto-update* via `skipWaiting()`, `clients.claim()`, dan `controllerchange`.
  - Tombol pill **Online / Offline** di header untuk memantau status koneksi sekaligus mensimulasikan mode *offline* saat pengujian, dilengkapi banner dan toast indikator koneksi.
  - Pengingat lokal jadwal dan tugas melalui Notification API pada ikon lonceng serta notifikasi otomatis maksimal sekali per sesi saat aplikasi dibuka (jika izin notifikasi sudah aktif).

---

## Struktur Folder

```text
PWA-PRIO/
├── index.html                  # Halaman utama SPA dengan 4 view & navigasi bawah
├── manifest.json               # Konfigurasi Web App Manifest JADIVA
├── sw.js                       # Service Worker (install, activate, fetch, notificationclick)
├── package.json                # Konfigurasi npm & skrip build Tailwind CSS
├── tailwind.config.js          # Konfigurasi tema warna & scanning file Tailwind
├── README.md                   # Dokumentasi proyek
├── assets/
│   └── icons/
│       └── logo.jpeg           # Logo aplikasi & ikon PWA
├── css/
│   ├── input.css               # Sumber directive Tailwind CSS
│   └── output.css              # Hasil kompilasi CSS lokal (tanpa CDN)
├── data/
│   ├── announcements.json      # Data pengumuman kampus
│   ├── contacts.json           # Data direktori kontak layanan kampus
│   └── schedules.json          # Data awal jadwal perkuliahan
├── js/
│   ├── app.js                  # Entry point, routing SPA, SW registration, event & notifikasi
│   ├── db.js                   # Konfigurasi IndexedDB (Dexie.js) & operasi CRUD lokal
│   └── ui.js                   # Helper rendering komponen DOM & format tanggal Indonesia
└── lib/
    └── dexie.min.js            # Library Dexie.js lokal untuk manajemen IndexedDB
```

---

## Prasyarat & Instalasi

### Prasyarat
- **Browser modern** dengan dukungan ES6 Modules, IndexedDB, Service Worker, dan Notification API (Google Chrome, Microsoft Edge, Mozilla Firefox, atau Safari).
- **Server HTTP lokal atau hosting HTTPS** (Service Worker dan Web App Manifest tidak berjalan lewat protokol `file://`). Contoh: ekstensi *Live Server* di VS Code, `npx serve`, atau hosting HTTPS seperti Vercel / Cloudflare Pages.
- **Node.js & npm** *(opsional, hanya diperlukan jika ingin mengedit dan mengompilasi ulang Tailwind CSS)*.

### Dependensi (`package.json`)
- `dexie` (`^4.0.11`) — sudah tersedia secara lokal di `lib/dexie.min.js`.
- `tailwindcss` (`^3.4.17`) — *devDependency* untuk kompilasi `css/input.css` ke `css/output.css`.

### Langkah Instalasi
1. Clone repositori ini lalu masuk ke direktori proyek:
   ```bash
   git clone <URL_REPOSITORI>
   cd PWA-PRIO
   ```
2. Pasang paket Node.js (untuk Tailwind CLI):
   ```bash
   npm install
   ```
3. *(Opsional jika mengubah tampilan/class Tailwind)* Kompilasi ulang CSS lokal:
   ```bash
   npm run build:css
   ```
   Atau jalankan mode pantau saat pengembangan:
   ```bash
   npm run watch:css
   ```

---

## Cara Pakai / Contoh

### 1. Menjalankan Aplikasi Secara Lokal
Jalankan server statis dari folder root proyek (misalnya dengan `npx serve` atau ekstensi Live Server di VS Code):

```bash
npx serve .
```

Lalu buka alamat lokal yang ditampilkan (contoh: `http://localhost:3000/index.html`) melalui browser.

### 2. Contoh Alur Penggunaan
- **Melihat & Menambah Jadwal Kuliah:**
  1. Buka tab **Jadwal** di navigasi bawah, lalu pilih chip hari (`Semua`, `Senin`–`Sabtu`).
  2. Ketuk tombol **Tambah Jadwal**, isi form (Hari, Kode MK, Nama Mata Kuliah, SKS, Jam Mulai, Jam Selesai, Ruang, Dosen), lalu tekan **Simpan Jadwal**.
  3. Jadwal tersimpan di IndexedDB dan otomatis menyinkronkan widget **Jadwal Kuliah Hari Ini** di tab **Beranda**.
- **Mencatat Tugas Kuliah:**
  1. Buka tab **Tugas**, ketuk **Tambah Tugas**.
  2. Isi judul tugas, mata kuliah, pilih tenggat tanggal pada kolom `"Hari, Tanggal, Tahun"`, dan pilih prioritas (`Tinggi`, `Sedang`, `Rendah`).
  3. Ketuk lingkaran di sebelah kiri kartu untuk menandai tugas selesai, atau gunakan ikon filter di kanan atas untuk menyaring tugas.
- **Mencari Pengumuman, Bookmark Luring, & Menghubungi Kampus:**
  1. Buka tab **Info Kampus**, ketik kata kunci pada kolom pencarian (`Cari pengumuman atau kontak bagian...`) atau pilih chip kategori (`Akademik`, `Kemahasiswaan`, `Beasiswa`, `Kontak`).
  2. Ketuk ikon bookmark pada pengumuman untuk menyimpannya agar tetap dapat dibaca di tab **Tugas → Tersimpan** saat *offline*.
  3. Ketuk tombol **Hubungi** pada daftar **Direktori Kontak Cepat** untuk menyalin email/telepon atau membuka panggilan dan WhatsApp.
- **Menguji Mode Offline, Notifikasi, & Instalasi PWA:**
  1. Ketuk tombol pill **`Online`** di header untuk mensimulasikan mode **`Offline`** (atau centang *Offline* di tab *Network* Chrome DevTools). Banner `"Mode Offline — Menampilkan data tersimpan"` akan muncul dan data tetap dapat diakses.
  2. Ketuk ikon lonceng di header **Beranda** untuk mengaktifkan izin notifikasi dan menerima pengingat jadwal/tugas terdekat.
  3. Saat browser memunculkan event `beforeinstallprompt`, ketuk tombol **Install** / **Install Aplikasi** di header untuk memasang **JADIVA** ke layar utama perangkat.
