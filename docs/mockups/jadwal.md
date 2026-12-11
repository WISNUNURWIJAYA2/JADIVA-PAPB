<!DOCTYPE html><html lang="id"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Jadwal — KampusKu | STIKOM Poltek Cirebon</title>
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
  <div class="min-h-[884px] w-full max-w-md mx-auto bg-surface flex flex-col relative pb-36" data-stitch-vh="min-h-[884px]===min-h-screen">

    <!-- Top Header -->
    <header class="sticky top-0 z-20 bg-surface-container border-b border-outline-variant px-4 py-2.5 flex items-center justify-between gap-2">
      <div class="flex flex-col min-w-0">
        <h1 class="font-headline text-headline-sm text-on-surface tracking-tight min-w-0" data-design-text-token="headline-sm">Jadwal Perkuliahan</h1>
        <p class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">Semester 6 • Sistem Informasi</p>
      </div>

      <!-- COMPONENT: button-with-icon -->
      <button id="offline-save-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" aria-pressed="false" class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-md bg-surface-container-low text-on-surface border border-outline-variant hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change shrink-0">
        <span class="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">download</span>
        <span class="font-label text-label-md whitespace-nowrap" data-design-text-token="label-md">Simpan Offline</span>
      </button>
    </header>

    <!-- Day Selector Tabs -->
    <section aria-label="Pilih Hari" class="bg-surface-container border-b border-outline-variant px-4 py-2.5">
      <div role="tablist" aria-label="Hari Perkuliahan" class="flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button role="tab" aria-selected="true" data-day-tab="senin" type="button" class="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-primary text-on-primary font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-md">Senin</span>
        </button>
        <button role="tab" aria-selected="false" data-day-tab="selasa" type="button" class="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-md">Selasa</span>
        </button>
        <button role="tab" aria-selected="false" data-day-tab="rabu" type="button" class="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-md">Rabu</span>
        </button>
        <button role="tab" aria-selected="false" data-day-tab="kamis" type="button" class="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-md">Kamis</span>
        </button>
        <button role="tab" aria-selected="false" data-day-tab="jumat" type="button" class="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-md">Jumat</span>
        </button>
        <button role="tab" aria-selected="false" data-day-tab="sabtu" type="button" class="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container font-label text-label-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-md">Sabtu</span>
        </button>
      </div>
    </section>

    <!-- Main Content: Schedule Timeline -->
    <main class="flex-1 flex flex-col gap-4 px-4 pt-5">
      <div class="flex items-center justify-between gap-2">
        <h2 id="day-title" class="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">Senin, 7 Desember 2026</h2>
        <span id="day-count" class="font-label text-label-md text-on-secondary-container" data-design-text-token="label-md">3 Mata Kuliah</span>
      </div>

      <!-- Senin Panel -->
      <div id="panel-senin" data-day-panel="senin" class="relative flex flex-col gap-4">
        <!-- Vertical Timeline Line -->
        <div class="absolute left-3 -translate-x-1/2 top-6 bottom-6 w-0.5 bg-outline-variant" aria-hidden="true"></div>

        <!-- Class 1: Active -->
        <div class="relative flex items-start gap-3">
          <div class="relative z-10 mt-5 w-6 h-6 rounded-full bg-primary-container border-2 border-primary flex items-center justify-center shrink-0" aria-hidden="true">
            <span class="w-2 h-2 rounded-full bg-emerald-online"></span>
          </div>
          <!-- COMPONENT: card-outlined -->
          <article data-component-id="card-outlined" data-component-type="card" data-component-variant="outlined" class="flex-1 min-w-0 bg-surface-container text-on-surface-container rounded-lg border-2 border-primary p-4 shadow-[0_4px_14px_-2px_rgba(30,64,175,0.12)] flex flex-col gap-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 text-primary">
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">schedule</span>
                <span class="font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">08:00 - 10:30</span>
              </span>
              <!-- COMPONENT: badge-success -->
              <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-status-online-container text-on-status-online-container shrink-0">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-online" aria-hidden="true"></span>
                <span class="font-label text-label-md" data-design-text-token="label-md">Aktif</span>
              </span>
            </div>
            <h3 class="font-title text-title-md text-on-surface text-balance" data-design-text-token="title-md">Pemrograman Aplikasi Perangkat Bergerak (PAPB)</h3>
            <div class="flex items-center gap-2 text-on-surface-variant">
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">location_on</span>
              <span class="font-body text-body-sm" data-design-text-token="body-sm">3 SKS • Lab Komputer 2</span>
            </div>
          </article>
        </div>

        <!-- Class 2 -->
        <div class="relative flex items-start gap-3">
          <div class="relative z-10 mt-5 w-6 h-6 rounded-full bg-surface-container border-2 border-outline flex items-center justify-center shrink-0" aria-hidden="true">
            <span class="w-2 h-2 rounded-full bg-outline"></span>
          </div>
          <!-- COMPONENT: card-elevated -->
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="flex-1 min-w-0 bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2.5">
            <div class="flex items-center gap-1.5 text-on-surface-variant">
              <span class="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">schedule</span>
              <span class="font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">10:45 - 12:15</span>
            </div>
            <h3 class="font-title text-title-md text-on-surface text-balance" data-design-text-token="title-md">Manajemen Proyek Sistem Informasi</h3>
            <div class="flex items-center gap-2 text-on-surface-variant">
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">location_on</span>
              <span class="font-body text-body-sm" data-design-text-token="body-sm">2 SKS • Ruang 201</span>
            </div>
          </article>
        </div>

        <!-- Class 3 -->
        <div class="relative flex items-start gap-3">
          <div class="relative z-10 mt-5 w-6 h-6 rounded-full bg-surface-container border-2 border-outline flex items-center justify-center shrink-0" aria-hidden="true">
            <span class="w-2 h-2 rounded-full bg-outline"></span>
          </div>
          <!-- COMPONENT: card-elevated -->
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" class="flex-1 min-w-0 bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2.5">
            <div class="flex items-center gap-1.5 text-on-surface-variant">
              <span class="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">schedule</span>
              <span class="font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">13:00 - 15:00</span>
            </div>
            <h3 class="font-title text-title-md text-on-surface text-balance" data-design-text-token="title-md">Sistem Pendukung Keputusan</h3>
            <div class="flex items-center gap-2 text-on-surface-variant">
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">location_on</span>
              <span class="font-body text-body-sm" data-design-text-token="body-sm">3 SKS • Ruang Teori 304</span>
            </div>
          </article>
        </div>
      </div>

      <!-- Dynamic Other Days Panel (Hidden by default) -->
      <div id="panel-other" class="hidden flex-col gap-3">
        <article class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
          <div class="flex items-center gap-1.5 text-on-surface-variant">
            <span class="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">schedule</span>
            <span id="other-time" class="font-mono text-mono-sm tabular-nums" data-design-text-token="mono-sm">09:00 - 11:30</span>
          </div>
          <h3 id="other-course" class="font-title text-title-md text-on-surface" data-design-text-token="title-md">Rekayasa Perangkat Lunak Lanjut</h3>
          <div class="flex items-center gap-2 text-on-surface-variant">
            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">location_on</span>
            <span id="other-room" class="font-body text-body-sm" data-design-text-token="body-sm">3 SKS • Lab Komputer 1</span>
          </div>
        </article>
      </div>
    </main>

    <!-- Floating Action Button (FAB) -->
    <div class="fixed bottom-20 inset-x-0 max-w-md mx-auto px-4 flex justify-end pointer-events-none z-20">
      <!-- COMPONENT: button-primary -->
      
    </div>

    <!-- Fixed Bottom Navigation Bar -->
    <nav aria-label="Navigasi Utama" class="fixed bottom-0 inset-x-0 z-30 max-w-md mx-auto bg-surface-container border-t border-outline-variant px-2 py-1.5">
      <ul class="grid grid-cols-4 items-center">
        <li>
          <a href="../beranda/Beranda.html" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">home</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Beranda</span>
          </a>
        </li>
        <li>
          <a href="#jadwal" aria-current="page" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">calendar_month</span>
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
    // Simpan Offline toggle
    const offlineBtn = document.getElementById('offline-save-btn');
    offlineBtn.addEventListener('click', () => {
      const saved = offlineBtn.getAttribute('aria-pressed') === 'true';
      const next = !saved;
      offlineBtn.setAttribute('aria-pressed', String(next));
      const icon = offlineBtn.querySelector('.material-symbols-outlined');
      const label = offlineBtn.querySelector('[data-design-text-token]');
      if (next) {
        offlineBtn.classList.remove('bg-surface-container-low', 'text-on-surface');
        offlineBtn.classList.add('bg-status-online-container', 'text-on-status-online-container');
        icon.textContent = 'check_circle';
        icon.classList.remove('text-primary');
        icon.classList.add('text-emerald-online');
        label.textContent = 'Tersimpan';
      } else {
        offlineBtn.classList.remove('bg-status-online-container', 'text-on-status-online-container');
        offlineBtn.classList.add('bg-surface-container-low', 'text-on-surface');
        icon.textContent = 'download';
        icon.classList.remove('text-emerald-online');
        icon.classList.add('text-primary');
        label.textContent = 'Simpan Offline';
      }
    });

    // Day selector tabs
    const dayData = {
      senin: { title: 'Senin, 7 Desember 2026', count: '3 Mata Kuliah' },
      selasa: { title: 'Selasa, 8 Desember 2026', count: '1 Mata Kuliah', time: '09:00 - 11:30', course: 'Rekayasa Perangkat Lunak Lanjut', room: '3 SKS • Lab Komputer 1' },
      rabu: { title: 'Rabu, 9 Desember 2026', count: '1 Mata Kuliah', time: '08:00 - 10:30', course: 'Keamanan Informasi & Jaringan', room: '3 SKS • Ruang Teori 205' },
      kamis: { title: 'Kamis, 10 Desember 2026', count: '1 Mata Kuliah', time: '10:00 - 12:30', course: 'Metodologi Penelitian Sistem Informasi', room: '3 SKS • Ruang Teori 302' },
      jumat: { title: 'Jumat, 11 Desember 2026', count: '1 Mata Kuliah', time: '08:30 - 10:10', course: 'Etika Profesi Teknologi Informasi', room: '2 SKS • Aula STIKOM' },
      sabtu: { title: 'Sabtu, 12 Desember 2026', count: 'Bimbingan', time: '09:00 - 11:00', course: 'Asistensi Proyek Akhir & Skripsi', room: 'Lab Riset Sistem Informasi' }
    };

    const tabs = document.querySelectorAll('[data-day-tab]');
    const panelSenin = document.getElementById('panel-senin');
    const panelOther = document.getElementById('panel-other');
    const dayTitle = document.getElementById('day-title');
    const dayCount = document.getElementById('day-count');
    const otherTime = document.getElementById('other-time');
    const otherCourse = document.getElementById('other-course');
    const otherRoom = document.getElementById('other-room');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.dayTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute('aria-selected', String(active));
          t.classList.toggle('bg-primary', active);
          t.classList.toggle('text-on-primary', active);
          t.classList.toggle('bg-surface-container-low', !active);
          t.classList.toggle('text-on-surface-variant', !active);
        });

        const info = dayData[key];
        dayTitle.textContent = info.title;
        dayCount.textContent = info.count;

        if (key === 'senin') {
          panelSenin.classList.remove('hidden');
          panelOther.classList.add('hidden');
          panelOther.classList.remove('flex');
        } else {
          panelSenin.classList.add('hidden');
          panelOther.classList.remove('hidden');
          panelOther.classList.add('flex');
          otherTime.textContent = info.time;
          otherCourse.textContent = info.course;
          otherRoom.textContent = info.room;
        }
      });
    });
  </script>


</body></html>