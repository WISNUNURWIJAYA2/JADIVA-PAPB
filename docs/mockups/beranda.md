<!DOCTYPE html><html lang="id"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Beranda — KampusKu | STIKOM Poltek Cirebon</title>
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script id="tailwind-config">/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#1E40AF',
        'on-primary': '#FFFFFF',
        'primary-container': '#EFEFFF',
        'on-primary-container': '#173BAB',
        'secondary': '#0284C7',
        'on-secondary': '#001524',
        'secondary-container': '#E7F2FF',
        'on-secondary-container': '#004B73',
        'surface': '#F8FAFC',
        'on-surface': '#0F172A',
        'surface-container': '#FFFFFF',
        'on-surface-container': '#0F172A',
        'surface-container-low': '#F1F5F9',
        'on-surface-variant': '#475569',
        'outline': '#94A3B8',
        'outline-variant': '#E2E8F0',
        'emerald-online': '#10B981',
        'status-online-container': '#D1FAE5',
        'on-status-online-container': '#005236',
        'amber-deadline': '#F59E0B',
        'status-deadline-container': '#FEF3C7',
        'on-status-deadline-container': '#653E00',
        'error': '#BA1A1A',
        'on-error': '#FFFFFF',
      },
      borderRadius: {
        'sm': '8px',
        'DEFAULT': '12px',
        'md': '12px',
        'lg': '16px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '12px',
        'gutter-lg': '16px',
        'gutter-xl': '24px',
        'section': '24px',
        'page-margin': '16px',
      },
      fontFamily: {
        'headline': ['"Plus Jakarta Sans"', 'sans-serif'],
        'title': ['"Plus Jakarta Sans"', 'sans-serif'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
        'label': ['"Plus Jakarta Sans"', 'sans-serif'],
        'mono': ['"Spline Sans Mono"', 'monospace'],
      },
      fontSize: {
        'headline-lg': ['28px', { lineHeight: '34px', letterSpacing: '-0.4px', fontWeight: '700' }],
        'headline-lg-mobile': ['24px', { lineHeight: '30px', letterSpacing: '-0.3px', fontWeight: '700' }],
        'headline-sm': ['18px', { lineHeight: '24px', letterSpacing: '-0.2px', fontWeight: '700' }],
        'title-md': ['16px', { lineHeight: '22px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'title-sm': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'body-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.1px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.2px', fontWeight: '600' }],
        'mono-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '120ms',
        'surface-enter': '220ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
</script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;family=Spline+Sans+Mono:wght@400;500;600&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block" rel="stylesheet">
  <style>
    .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, .material-icons {
      display: inline-block;
      width: 1em;
      height: 1em;
      line-height: 1 !important;
      box-sizing: content-box;
      overflow: hidden;
      white-space: nowrap;
      direction: ltr;
      vertical-align: middle;
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body class="bg-surface text-on-surface font-body antialiased">
  <div class="min-h-[884px] w-full max-w-md mx-auto bg-surface flex flex-col relative pb-24" data-stitch-vh="min-h-[884px]===min-h-screen">

    <!-- Top App Bar -->
    <header class="sticky top-0 z-20 bg-surface-container border-b border-outline-variant px-4 py-2.5 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 min-w-0">
        <!-- App Logo Mark -->
        <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-[0_2px_6px_-1px_rgba(30,64,175,0.28)]" aria-hidden="true">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
          </svg>
        </div>
        <span class="font-headline text-headline-sm text-on-surface tracking-tight min-w-0" data-design-text-token="headline-sm">KampusKu</span>
      </div>

      <div class="flex items-center gap-2 shrink-0">
        <!-- COMPONENT: badge-success -->
        <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-online-container text-on-status-online-container">
          <span class="material-symbols-outlined text-[16px] text-emerald-online" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">check_circle</span>
          <span class="font-label text-label-md whitespace-nowrap" data-design-text-token="label-md">Mode Offline Siap</span>
        </span>

        <!-- COMPONENT: button-icon -->
        <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Notifikasi" class="relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-surface-container text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span class="material-symbols-outlined text-[22px]" aria-hidden="true">notifications</span>
          <span aria-hidden="true" class="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-amber-deadline ring-2 ring-surface-container"></span>
        </button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col gap-6 px-4 pt-5">

      <!-- Greeting Header -->
      <section aria-labelledby="greeting-heading" class="flex flex-col gap-1">
        <div class="flex items-center justify-between gap-2">
          <p class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">Semester 6  • Sistem Informasi</p>
          <time datetime="2026-12-07" class="font-body text-body-sm text-on-surface-variant tabular-nums" data-design-text-token="body-sm">Senin, 7 Desember 2026</time>
        </div>
        
        
      </section>

      <!-- Section 1: Jadwal Kuliah Hari Ini -->
      <section aria-labelledby="jadwal-heading" class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <h2 id="jadwal-heading" class="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">Jadwal Kuliah Hari Ini</h2>
          <span class="font-label text-label-md text-on-secondary-container" data-design-text-token="label-md">2 Mata Kuliah</span>
        </div>

        <!-- Horizontal Swipeable Cards -->
        <div class="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-1">

          <!-- Active Class Card -->
          <!-- COMPONENT: card-outlined -->
          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="w-[304px] shrink-0 snap-start bg-surface-container text-on-surface-container rounded-lg border-2 border-primary p-4 shadow-[0_4px_14px_-2px_rgba(30,64,175,0.12)] flex flex-col justify-between gap-3">
            <div class="flex flex-col gap-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-online-container text-on-status-online-container">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-online" aria-hidden="true"></span>
                  <span class="font-label text-label-md" data-design-text-token="label-md">Sedang Berlangsung</span>
                </span>
              </div>
              <h3 class="font-title text-title-md text-on-surface text-balance" data-design-text-token="title-md">Pemrograman Aplikasi Perangkat Bergerak</h3>
            </div>

            <div class="flex flex-col gap-1.5 pt-2 border-t border-outline-variant">
              <div class="flex items-center gap-2 text-primary">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">schedule</span>
                <span class="font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">08:00 - 10:30 WIB</span>
              </div>
              <div class="flex items-center gap-2 text-on-surface-variant">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">location_on</span>
                <span class="font-body text-body-sm" data-design-text-token="body-sm">Lab Komputer 2</span>
              </div>
              <div class="flex items-center gap-2 text-on-surface-variant">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">person</span>
                <span class="font-body text-body-sm" data-design-text-token="body-sm">Dosen Pengampu, M.Kom.</span>
              </div>
            </div>
          </article>

          <!-- Next Class Card -->
          <!-- COMPONENT: card-elevated -->
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="w-[304px] shrink-0 snap-start bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col justify-between gap-3">
            <div class="flex flex-col gap-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container">
                  <span class="font-label text-label-md" data-design-text-token="label-md">Berikutnya</span>
                </span>
              </div>
              <h3 class="font-title text-title-md text-on-surface text-balance" data-design-text-token="title-md">Sistem Pendukung Keputusan</h3>
            </div>

            <div class="flex flex-col gap-1.5 pt-2 border-t border-outline-variant">
              <div class="flex items-center gap-2 text-on-surface">
                <span class="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">schedule</span>
                <span class="font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">13:00 - 15:00 WIB</span>
              </div>
              <div class="flex items-center gap-2 text-on-surface-variant">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">location_on</span>
                <span class="font-body text-body-sm" data-design-text-token="body-sm">Ruang Teori 304</span>
              </div>
            </div>
          </article>

        </div>
      </section>

      <!-- Section 2: Pengumuman Terbaru -->
      <section aria-labelledby="pengumuman-heading" class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <h2 id="pengumuman-heading" class="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">Pengumuman Terbaru</h2>
          <a href="#info-kampus" class="inline-flex items-center min-h-[44px] px-1 font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">Lihat Semua</a>
        </div>

        <div class="grid grid-cols-1 gap-3">
          <!-- Announcement Card 1 -->
          <!-- COMPONENT: card-interactive -->
          <article data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <!-- COMPONENT: badge-status -->
              <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                <span class="font-label text-label-md" data-design-text-token="label-md">Akademik</span>
              </span>
              <button type="button" aria-label="Simpan pengumuman Jadwal Pengumpulan Proyek Akhir PWA" aria-pressed="false" data-bookmark-btn class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 -my-2 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
                <span class="material-symbols-outlined text-[22px]" aria-hidden="true">bookmark</span>
              </button>
            </div>
            <h3 class="font-title text-title-sm text-on-surface text-balance" data-design-text-token="title-sm">Jadwal Pengumpulan Proyek Akhir PWA</h3>
            <p class="font-body text-body-sm text-on-surface-variant text-pretty" data-design-text-token="body-sm">Batas akhir unggah tautan HTTPS &amp; laporan SDLC via Google Classroom.</p>
          </article>

          <!-- Announcement Card 2 -->
          <!-- COMPONENT: card-interactive -->
          <article data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <span data-component-id="badge-status-accent" data-component-type="badge" data-component-variant="status" role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container">
                <span class="font-label text-label-md" data-design-text-token="label-md">Kemahasiswaan</span>
              </span>
              <button type="button" aria-label="Simpan pengumuman Pendaftaran Sidang Proposal Skripsi Gelombang 2" aria-pressed="true" data-bookmark-btn class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 -my-2 rounded-full text-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
                <span class="material-symbols-outlined text-[22px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">bookmark</span>
              </button>
            </div>
            <h3 class="font-title text-title-sm text-on-surface text-balance" data-design-text-token="title-sm">Pendaftaran Sidang Proposal Skripsi Gelombang 2</h3>
            <p class="font-body text-body-sm text-on-surface-variant text-pretty" data-design-text-token="body-sm">Verifikasi berkas administrasi dibuka hingga Jumat pukul 16:00.</p>
          </article>
        </div>
      </section>

      <!-- Section 3: Tugas Mendekati Tenggat -->
      <section aria-labelledby="tugas-heading" class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <h2 id="tugas-heading" class="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">Tugas Mendekati Tenggat</h2>
          <span class="font-label text-label-md text-on-surface-variant tabular-nums" id="task-counter" data-design-text-token="label-md">1/2 Selesai</span>
        </div>

        <div class="bg-surface-container rounded-lg border border-outline-variant shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] divide-y divide-outline-variant overflow-hidden">
          <!-- Task Item 1 (Unchecked) -->
          <!-- COMPONENT: checkbox-standard -->
          <label data-component-id="checkbox-standard" data-component-type="checkbox" data-component-variant="standard" class="flex items-center justify-between gap-3 min-h-[56px] px-4 py-3 cursor-pointer hover:bg-surface-container-low transition-colors duration-state-change ease-state-change">
            <span class="flex items-center gap-3 min-w-0">
              <input type="checkbox" name="tugas" value="service-worker" data-task-checkbox class="w-5 h-5 rounded-sm border-outline text-primary focus:ring-primary shrink-0">
              <span class="font-title text-title-sm text-on-surface text-pretty" data-task-title data-design-text-token="title-sm">Finalisasi Service Worker &amp; Caching</span>
            </span>
            <!-- COMPONENT: badge-warning -->
            <span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" data-task-badge role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-deadline-container text-on-status-deadline-container shrink-0">
              <span class="font-label text-label-md tabular-nums whitespace-nowrap" data-design-text-token="label-md">Besok, 23:59</span>
            </span>
          </label>

          <!-- Task Item 2 (Checked) -->
          <!-- COMPONENT: checkbox-checked -->
          <label data-component-id="checkbox-checked" data-component-type="checkbox" data-component-variant="checked" class="flex items-center justify-between gap-3 min-h-[56px] px-4 py-3 bg-surface-container-low cursor-pointer transition-colors duration-state-change ease-state-change">
            <span class="flex items-center gap-3 min-w-0">
              <input type="checkbox" name="tugas" value="prd-arsitektur" checked data-task-checkbox class="w-5 h-5 rounded-sm border-outline text-primary focus:ring-primary shrink-0">
              <span class="font-body text-body-md text-on-surface-variant line-through text-pretty" data-task-title data-design-text-token="body-md">Unggah Dokumen PRD &amp; Arsitektur</span>
            </span>
            <span data-task-badge role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-online-container text-on-status-online-container shrink-0">
              <span class="font-label text-label-md whitespace-nowrap" data-design-text-token="label-md">Selesai</span>
            </span>
          </label>
        </div>
      </section>

    </main>

    <!-- Fixed Bottom Navigation Bar -->
    <nav aria-label="Navigasi Utama" class="fixed bottom-0 inset-x-0 z-30 max-w-md mx-auto bg-surface-container border-t border-outline-variant px-2 py-1.5">
      <ul class="grid grid-cols-4 items-center">
        <li>
          <a href="#beranda" aria-current="page" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">home</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Beranda</span>
          </a>
        </li>
        <li>
          <a href="#jadwal" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">calendar_month</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Jadwal</span>
          </a>
        </li>
        <li>
          <a href="#tugas" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">task_alt</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Tugas</span>
          </a>
        </li>
        <li>
          <a href="#info-kampus" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">campaign</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Info Kampus</span>
          </a>
        </li>
      </ul>
    </nav>

  </div>

  <script>
    // Interactive bookmark toggles
    document.querySelectorAll('[data-bookmark-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isPressed = btn.getAttribute('aria-pressed') === 'true';
        const next = !isPressed;
        btn.setAttribute('aria-pressed', String(next));
        const icon = btn.querySelector('.material-symbols-outlined');
        if (next) {
          btn.classList.remove('text-on-surface-variant');
          btn.classList.add('text-primary');
          icon.style.fontVariationSettings = "'FILL' 1";
        } else {
          btn.classList.remove('text-primary');
          btn.classList.add('text-on-surface-variant');
          icon.style.fontVariationSettings = "'FILL' 0";
        }
      });
    });

    // Interactive task checklist toggles
    const taskCheckboxes = document.querySelectorAll('[data-task-checkbox]');
    const taskCounter = document.getElementById('task-counter');

    function updateTaskCounter() {
      const total = taskCheckboxes.length;
      const done = Array.from(taskCheckboxes).filter((cb) => cb.checked).length;
      if (taskCounter) {
        taskCounter.textContent = `${done}/${total} Selesai`;
      }
    }

    taskCheckboxes.forEach((cb) => {
      cb.addEventListener('change', () => {
        const row = cb.closest('label');
        const title = row.querySelector('[data-task-title]');
        const badge = row.querySelector('[data-task-badge]');
        const badgeText = badge.querySelector('span');
        if (cb.checked) {
          row.classList.add('bg-surface-container-low');
          title.classList.add('line-through', 'text-on-surface-variant');
          title.classList.remove('text-on-surface');
          badge.classList.remove('bg-status-deadline-container', 'text-on-status-deadline-container');
          badge.classList.add('bg-status-online-container', 'text-on-status-online-container');
          if (!badge.dataset.originalLabel) {
            badge.dataset.originalLabel = badgeText.textContent;
          }
          badgeText.textContent = 'Selesai';
        } else {
          row.classList.remove('bg-surface-container-low');
          title.classList.remove('line-through', 'text-on-surface-variant');
          title.classList.add('text-on-surface');
          badge.classList.remove('bg-status-online-container', 'text-on-status-online-container');
          badge.classList.add('bg-status-deadline-container', 'text-on-status-deadline-container');
          badgeText.textContent = badge.dataset.originalLabel || 'Besok, 23:59';
        }
        updateTaskCounter();
      });
    });
  </script>


</body></html><!DOCTYPE html><html lang="id"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Beranda — KampusKu | STIKOM Poltek Cirebon</title>
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script id="tailwind-config">/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#1E40AF',
        'on-primary': '#FFFFFF',
        'primary-container': '#EFEFFF',
        'on-primary-container': '#173BAB',
        'secondary': '#0284C7',
        'on-secondary': '#001524',
        'secondary-container': '#E7F2FF',
        'on-secondary-container': '#004B73',
        'surface': '#F8FAFC',
        'on-surface': '#0F172A',
        'surface-container': '#FFFFFF',
        'on-surface-container': '#0F172A',
        'surface-container-low': '#F1F5F9',
        'on-surface-variant': '#475569',
        'outline': '#94A3B8',
        'outline-variant': '#E2E8F0',
        'emerald-online': '#10B981',
        'status-online-container': '#D1FAE5',
        'on-status-online-container': '#005236',
        'amber-deadline': '#F59E0B',
        'status-deadline-container': '#FEF3C7',
        'on-status-deadline-container': '#653E00',
        'error': '#BA1A1A',
        'on-error': '#FFFFFF',
      },
      borderRadius: {
        'sm': '8px',
        'DEFAULT': '12px',
        'md': '12px',
        'lg': '16px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '12px',
        'gutter-lg': '16px',
        'gutter-xl': '24px',
        'section': '24px',
        'page-margin': '16px',
      },
      fontFamily: {
        'headline': ['"Plus Jakarta Sans"', 'sans-serif'],
        'title': ['"Plus Jakarta Sans"', 'sans-serif'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
        'label': ['"Plus Jakarta Sans"', 'sans-serif'],
        'mono': ['"Spline Sans Mono"', 'monospace'],
      },
      fontSize: {
        'headline-lg': ['28px', { lineHeight: '34px', letterSpacing: '-0.4px', fontWeight: '700' }],
        'headline-lg-mobile': ['24px', { lineHeight: '30px', letterSpacing: '-0.3px', fontWeight: '700' }],
        'headline-sm': ['18px', { lineHeight: '24px', letterSpacing: '-0.2px', fontWeight: '700' }],
        'title-md': ['16px', { lineHeight: '22px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'title-sm': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'body-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.1px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.2px', fontWeight: '600' }],
        'mono-sm': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '120ms',
        'surface-enter': '220ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
</script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;family=Spline+Sans+Mono:wght@400;500;600&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block" rel="stylesheet">
  <style>
    .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, .material-icons {
      display: inline-block;
      width: 1em;
      height: 1em;
      line-height: 1 !important;
      box-sizing: content-box;
      overflow: hidden;
      white-space: nowrap;
      direction: ltr;
      vertical-align: middle;
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body class="bg-surface text-on-surface font-body antialiased">
  <div class="min-h-[884px] w-full max-w-md mx-auto bg-surface flex flex-col relative pb-24" data-stitch-vh="min-h-[884px]===min-h-screen">

    <!-- Top App Bar -->
    <header class="sticky top-0 z-20 bg-surface-container border-b border-outline-variant px-4 py-2.5 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 min-w-0">
        <!-- App Logo Mark -->
        <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-[0_2px_6px_-1px_rgba(30,64,175,0.28)]" aria-hidden="true">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
          </svg>
        </div>
        <span class="font-headline text-headline-sm text-on-surface tracking-tight min-w-0" data-design-text-token="headline-sm">KampusKu</span>
      </div>

      <div class="flex items-center gap-2 shrink-0">
        <!-- COMPONENT: badge-success -->
        <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-online-container text-on-status-online-container">
          <span class="material-symbols-outlined text-[16px] text-emerald-online" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">check_circle</span>
          <span class="font-label text-label-md whitespace-nowrap" data-design-text-token="label-md">Mode Offline Siap</span>
        </span>

        <!-- COMPONENT: button-icon -->
        <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Notifikasi" class="relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-surface-container text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span class="material-symbols-outlined text-[22px]" aria-hidden="true">notifications</span>
          <span aria-hidden="true" class="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-amber-deadline ring-2 ring-surface-container"></span>
        </button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col gap-6 px-4 pt-5">

      <!-- Greeting Header -->
      <section aria-labelledby="greeting-heading" class="flex flex-col gap-1">
        <div class="flex items-center justify-between gap-2">
          <p class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">Semester 6  • Sistem Informasi</p>
          <time datetime="2026-12-07" class="font-body text-body-sm text-on-surface-variant tabular-nums" data-design-text-token="body-sm">Senin, 7 Desember 2026</time>
        </div>
        
        
      </section>

      <!-- Section 1: Jadwal Kuliah Hari Ini -->
      <section aria-labelledby="jadwal-heading" class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <h2 id="jadwal-heading" class="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">Jadwal Kuliah Hari Ini</h2>
          <span class="font-label text-label-md text-on-secondary-container" data-design-text-token="label-md">2 Mata Kuliah</span>
        </div>

        <!-- Horizontal Swipeable Cards -->
        <div class="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-1">

          <!-- Active Class Card -->
          <!-- COMPONENT: card-outlined -->
          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="w-[304px] shrink-0 snap-start bg-surface-container text-on-surface-container rounded-lg border-2 border-primary p-4 shadow-[0_4px_14px_-2px_rgba(30,64,175,0.12)] flex flex-col justify-between gap-3">
            <div class="flex flex-col gap-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-online-container text-on-status-online-container">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-online" aria-hidden="true"></span>
                  <span class="font-label text-label-md" data-design-text-token="label-md">Sedang Berlangsung</span>
                </span>
              </div>
              <h3 class="font-title text-title-md text-on-surface text-balance" data-design-text-token="title-md">Pemrograman Aplikasi Perangkat Bergerak</h3>
            </div>

            <div class="flex flex-col gap-1.5 pt-2 border-t border-outline-variant">
              <div class="flex items-center gap-2 text-primary">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">schedule</span>
                <span class="font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">08:00 - 10:30 WIB</span>
              </div>
              <div class="flex items-center gap-2 text-on-surface-variant">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">location_on</span>
                <span class="font-body text-body-sm" data-design-text-token="body-sm">Lab Komputer 2</span>
              </div>
              <div class="flex items-center gap-2 text-on-surface-variant">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">person</span>
                <span class="font-body text-body-sm" data-design-text-token="body-sm">Dosen Pengampu, M.Kom.</span>
              </div>
            </div>
          </article>

          <!-- Next Class Card -->
          <!-- COMPONENT: card-elevated -->
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="w-[304px] shrink-0 snap-start bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col justify-between gap-3">
            <div class="flex flex-col gap-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container">
                  <span class="font-label text-label-md" data-design-text-token="label-md">Berikutnya</span>
                </span>
              </div>
              <h3 class="font-title text-title-md text-on-surface text-balance" data-design-text-token="title-md">Sistem Pendukung Keputusan</h3>
            </div>

            <div class="flex flex-col gap-1.5 pt-2 border-t border-outline-variant">
              <div class="flex items-center gap-2 text-on-surface">
                <span class="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">schedule</span>
                <span class="font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">13:00 - 15:00 WIB</span>
              </div>
              <div class="flex items-center gap-2 text-on-surface-variant">
                <span class="material-symbols-outlined text-[18px]" aria-hidden="true">location_on</span>
                <span class="font-body text-body-sm" data-design-text-token="body-sm">Ruang Teori 304</span>
              </div>
            </div>
          </article>

        </div>
      </section>

      <!-- Section 2: Pengumuman Terbaru -->
      <section aria-labelledby="pengumuman-heading" class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <h2 id="pengumuman-heading" class="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">Pengumuman Terbaru</h2>
          <a href="#info-kampus" class="inline-flex items-center min-h-[44px] px-1 font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">Lihat Semua</a>
        </div>

        <div class="grid grid-cols-1 gap-3">
          <!-- Announcement Card 1 -->
          <!-- COMPONENT: card-interactive -->
          <article data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <!-- COMPONENT: badge-status -->
              <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                <span class="font-label text-label-md" data-design-text-token="label-md">Akademik</span>
              </span>
              <button type="button" aria-label="Simpan pengumuman Jadwal Pengumpulan Proyek Akhir PWA" aria-pressed="false" data-bookmark-btn class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 -my-2 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
                <span class="material-symbols-outlined text-[22px]" aria-hidden="true">bookmark</span>
              </button>
            </div>
            <h3 class="font-title text-title-sm text-on-surface text-balance" data-design-text-token="title-sm">Jadwal Pengumpulan Proyek Akhir PWA</h3>
            <p class="font-body text-body-sm text-on-surface-variant text-pretty" data-design-text-token="body-sm">Batas akhir unggah tautan HTTPS &amp; laporan SDLC via Google Classroom.</p>
          </article>

          <!-- Announcement Card 2 -->
          <!-- COMPONENT: card-interactive -->
          <article data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <span data-component-id="badge-status-accent" data-component-type="badge" data-component-variant="status" role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container">
                <span class="font-label text-label-md" data-design-text-token="label-md">Kemahasiswaan</span>
              </span>
              <button type="button" aria-label="Simpan pengumuman Pendaftaran Sidang Proposal Skripsi Gelombang 2" aria-pressed="true" data-bookmark-btn class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 -my-2 rounded-full text-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
                <span class="material-symbols-outlined text-[22px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">bookmark</span>
              </button>
            </div>
            <h3 class="font-title text-title-sm text-on-surface text-balance" data-design-text-token="title-sm">Pendaftaran Sidang Proposal Skripsi Gelombang 2</h3>
            <p class="font-body text-body-sm text-on-surface-variant text-pretty" data-design-text-token="body-sm">Verifikasi berkas administrasi dibuka hingga Jumat pukul 16:00.</p>
          </article>
        </div>
      </section>

      <!-- Section 3: Tugas Mendekati Tenggat -->
      <section aria-labelledby="tugas-heading" class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <h2 id="tugas-heading" class="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">Tugas Mendekati Tenggat</h2>
          <span class="font-label text-label-md text-on-surface-variant tabular-nums" id="task-counter" data-design-text-token="label-md">1/2 Selesai</span>
        </div>

        <div class="bg-surface-container rounded-lg border border-outline-variant shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] divide-y divide-outline-variant overflow-hidden">
          <!-- Task Item 1 (Unchecked) -->
          <!-- COMPONENT: checkbox-standard -->
          <label data-component-id="checkbox-standard" data-component-type="checkbox" data-component-variant="standard" class="flex items-center justify-between gap-3 min-h-[56px] px-4 py-3 cursor-pointer hover:bg-surface-container-low transition-colors duration-state-change ease-state-change">
            <span class="flex items-center gap-3 min-w-0">
              <input type="checkbox" name="tugas" value="service-worker" data-task-checkbox class="w-5 h-5 rounded-sm border-outline text-primary focus:ring-primary shrink-0">
              <span class="font-title text-title-sm text-on-surface text-pretty" data-task-title data-design-text-token="title-sm">Finalisasi Service Worker &amp; Caching</span>
            </span>
            <!-- COMPONENT: badge-warning -->
            <span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" data-task-badge role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-deadline-container text-on-status-deadline-container shrink-0">
              <span class="font-label text-label-md tabular-nums whitespace-nowrap" data-design-text-token="label-md">Besok, 23:59</span>
            </span>
          </label>

          <!-- Task Item 2 (Checked) -->
          <!-- COMPONENT: checkbox-checked -->
          <label data-component-id="checkbox-checked" data-component-type="checkbox" data-component-variant="checked" class="flex items-center justify-between gap-3 min-h-[56px] px-4 py-3 bg-surface-container-low cursor-pointer transition-colors duration-state-change ease-state-change">
            <span class="flex items-center gap-3 min-w-0">
              <input type="checkbox" name="tugas" value="prd-arsitektur" checked data-task-checkbox class="w-5 h-5 rounded-sm border-outline text-primary focus:ring-primary shrink-0">
              <span class="font-body text-body-md text-on-surface-variant line-through text-pretty" data-task-title data-design-text-token="body-md">Unggah Dokumen PRD &amp; Arsitektur</span>
            </span>
            <span data-task-badge role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-online-container text-on-status-online-container shrink-0">
              <span class="font-label text-label-md whitespace-nowrap" data-design-text-token="label-md">Selesai</span>
            </span>
          </label>
        </div>
      </section>

    </main>

    <!-- Fixed Bottom Navigation Bar -->
    <nav aria-label="Navigasi Utama" class="fixed bottom-0 inset-x-0 z-30 max-w-md mx-auto bg-surface-container border-t border-outline-variant px-2 py-1.5">
      <ul class="grid grid-cols-4 items-center">
        <li>
          <a href="#beranda" aria-current="page" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">home</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Beranda</span>
          </a>
        </li>
        <li>
          <a href="#jadwal" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">calendar_month</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Jadwal</span>
          </a>
        </li>
        <li>
          <a href="#tugas" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">task_alt</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Tugas</span>
          </a>
        </li>
        <li>
          <a href="#info-kampus" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">campaign</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Info Kampus</span>
          </a>
        </li>
      </ul>
    </nav>

  </div>

  <script>
    // Interactive bookmark toggles
    document.querySelectorAll('[data-bookmark-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isPressed = btn.getAttribute('aria-pressed') === 'true';
        const next = !isPressed;
        btn.setAttribute('aria-pressed', String(next));
        const icon = btn.querySelector('.material-symbols-outlined');
        if (next) {
          btn.classList.remove('text-on-surface-variant');
          btn.classList.add('text-primary');
          icon.style.fontVariationSettings = "'FILL' 1";
        } else {
          btn.classList.remove('text-primary');
          btn.classList.add('text-on-surface-variant');
          icon.style.fontVariationSettings = "'FILL' 0";
        }
      });
    });

    // Interactive task checklist toggles
    const taskCheckboxes = document.querySelectorAll('[data-task-checkbox]');
    const taskCounter = document.getElementById('task-counter');

    function updateTaskCounter() {
      const total = taskCheckboxes.length;
      const done = Array.from(taskCheckboxes).filter((cb) => cb.checked).length;
      if (taskCounter) {
        taskCounter.textContent = `${done}/${total} Selesai`;
      }
    }

    taskCheckboxes.forEach((cb) => {
      cb.addEventListener('change', () => {
        const row = cb.closest('label');
        const title = row.querySelector('[data-task-title]');
        const badge = row.querySelector('[data-task-badge]');
        const badgeText = badge.querySelector('span');
        if (cb.checked) {
          row.classList.add('bg-surface-container-low');
          title.classList.add('line-through', 'text-on-surface-variant');
          title.classList.remove('text-on-surface');
          badge.classList.remove('bg-status-deadline-container', 'text-on-status-deadline-container');
          badge.classList.add('bg-status-online-container', 'text-on-status-online-container');
          if (!badge.dataset.originalLabel) {
            badge.dataset.originalLabel = badgeText.textContent;
          }
          badgeText.textContent = 'Selesai';
        } else {
          row.classList.remove('bg-surface-container-low');
          title.classList.remove('line-through', 'text-on-surface-variant');
          title.classList.add('text-on-surface');
          badge.classList.remove('bg-status-online-container', 'text-on-status-online-container');
          badge.classList.add('bg-status-deadline-container', 'text-on-status-deadline-container');
          badgeText.textContent = badge.dataset.originalLabel || 'Besok, 23:59';
        }
        updateTaskCounter();
      });
    });
  </script>


</body></html>