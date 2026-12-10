### 1.1 Informasi Proyek

* **Nama Aplikasi:** SiKAMPUS Lite (Portal Informasi & Jadwal Akademik Mahasiswa)

* **Institusi Target:** Mahasiswa STIKOM Poltek Cirebon

* **Platform Target:** Mobile Web (Android/iOS Browser) dengan dukungan instalasi *Standalone* (PWA).

* **Tujuan Utama:** Menyediakan pusat akses cepat untuk jadwal perkuliahan, informasi pengumuman akademik, direktori kontak kampus, dan manajemen tugas kuliah yang tetap dapat diakses secara penuh meskipun perangkat dalam kondisi luring (*offline*).

### 1.2 Sasaran Pengguna (Target User)

* Mahasiswa aktif yang membutuhkan akses cepat ke jadwal ruang kelas dan kontak dosen/staf tanpa harus login berulang kali ke sistem akademik berat yang bergantung pada koneksi internet stabil.

### 1.3 Ruang Lingkup Fitur (Scope)

#### A. Kebutuhan Fungsional (Functional Requirements)

1. **Modul Jadwal Kuliah (Class Schedule):**

   * Menampilkan daftar mata kuliah berdasarkan hari (Senin–Sabtu).

   * Fitur filter cepat berdasarkan hari aktif.

   * Menampilkan detail mata kuliah: Nama Matkul, Kode, Jam, Ruang Kelas, dan Nama Dosen.

   * Pengguna dapat menambahkan/mengedit jadwal pribadi secara lokal.

2. **Modul Papan Pengumuman (Campus Announcements):**

   * Mengambil daftar pengumuman akademik terbaru dari sumber data dinamis (`announcements.json`).

   * Fitur pencarian pengumuman berdasarkan kata kunci dan filter kategori (Akademik, Kemahasiswaan, Beasiswa).

   * Fitur **Bookmark / Simpan Pengumuman** untuk dibaca kembali secara luring.

3. **Modul Manajemen Tugas (Academic To-Do List):**

   * Pengguna dapat membuat catatan tugas kuliah baru (Judul tugas, Mata kuliah terkait, Tenggat waktu/Deadline, Prioritas).

   * Menandai tugas sebagai selesai (*checklist*) atau menghapus tugas.

4. **Modul Direktori Layanan Kampus (Campus Directory):**

   * Daftar kontak penting (BAAK, Keuangan, Perpustakaan, Lab Komputer) dan tautan cepat ke layanan eksternal.

   * Tombol aksi langsung (Salin nomor/email atau buka WhatsApp admin).

#### B. Kebutuhan Non-Fungsional (Non-Functional Requirements)

1. **Offline-First Availability:** Seluruh halaman antarmuka, jadwal pribadi, tugas, dan pengumuman yang sudah dimuat/di-bookmark wajib dapat diakses tanpa koneksi internet.

2. **Installability:** Aplikasi memenuhi standar Web App Manifest sehingga memunculkan prompt *"Add to Home Screen"* dan berjalan dalam mode layar penuh (`standalone`).

3. **Mobile-First & Touch-Friendly:** Ukuran elemen interaktif (tombol, tab navigasi bawah) minimal $44 \times 44\text{ px}$ untuk kenyamanan sentuhan ibu jari, tanpa *horizontal overflow* pada resolusi $\ge 320\text{px}$.

4. **Production-Ready:** Bebas dari teks *Lorem Ipsum*, ikon rusak saat offline, maupun tautan mati.
