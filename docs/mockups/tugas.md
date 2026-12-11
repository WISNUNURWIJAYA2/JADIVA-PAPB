<!DOCTYPE html><html lang="id"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tugas — KampusKu | STIKOM Poltek Cirebon</title>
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
  </style>
</head>
<body class="bg-surface text-on-surface font-body antialiased">
  <div class="min-h-[884px] w-full max-w-md mx-auto bg-surface flex flex-col relative pb-24" data-stitch-vh="min-h-[884px]===min-h-screen">

    <!-- Top Header -->
    <header class="sticky top-0 z-20 bg-surface-container border-b border-outline-variant px-4 py-2.5 flex items-center justify-between gap-2">
      <div class="flex flex-col min-w-0">
        <h1 class="font-headline text-headline-sm text-on-surface tracking-tight min-w-0" data-design-text-token="headline-sm">Manajemen Tugas &amp; Informasi</h1>
        <p class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">Semester 6 • Sistem Informasi</p>
      </div>

      <!-- COMPONENT: button-icon -->
      <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Filter tugas" class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change shrink-0">
        <span class="material-symbols-outlined text-[22px]" aria-hidden="true">filter_list</span>
      </button>
    </header>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col gap-4 px-4 pt-4">

      <!-- Segmented Control / Tabs -->
      <div role="tablist" aria-label="Kategori Tugas dan Tersimpan" class="bg-surface-container-low p-1 rounded-md border border-outline-variant grid grid-cols-2 gap-1">
        <button role="tab" aria-selected="true" data-tugas-tab="daftar" type="button" class="min-h-[44px] px-3 py-2 rounded-sm bg-surface-container text-primary shadow-[0_1px_4px_rgba(15,23,42,0.08)] font-label text-label-md flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span id="tab-daftar-label" data-design-text-token="label-md">Daftar Tugas (4)</span>
        </button>
        <button role="tab" aria-selected="false" data-tugas-tab="tersimpan" type="button" class="min-h-[44px] px-3 py-2 rounded-sm text-on-surface-variant hover:text-on-surface font-label text-label-md flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
          <span data-design-text-token="label-md">Tersimpan (2)</span>
        </button>
      </div>

      <!-- Panel 1: Daftar Tugas -->
      <section id="panel-daftar" aria-label="Daftar Tugas Kuliah" class="flex flex-col gap-4">

        <!-- Add Task Quick Input Bar -->
        

        <!-- Task Cards List -->
        <div id="task-list" class="flex flex-col gap-3">

          <!-- Task Card 1: Prioritas Tinggi -->
          <article data-task-card class="bg-surface-container rounded-lg border border-outline-variant p-3.5 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex items-start gap-2">
            <label class="flex items-center justify-center min-h-[44px] min-w-[44px] -ml-1.5 -mt-1.5 cursor-pointer shrink-0">
              <input type="checkbox" data-task-checkbox aria-label="Tandai selesai Uji Audit Google Lighthouse PWA" class="w-5 h-5 rounded-sm border-outline text-primary focus:ring-primary">
            </label>
            <div class="flex-1 min-w-0 flex flex-col gap-2 pt-0.5">
              <h2 class="font-title text-title-sm text-on-surface text-pretty" data-task-title data-design-text-token="title-sm">Uji Audit Google Lighthouse PWA</h2>
              <div class="flex flex-wrap items-center gap-2">
                <span data-task-tag class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-error/10 text-error font-label text-label-md" data-design-text-token="label-md">Prioritas Tinggi</span>
                <span class="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  <span class="material-symbols-outlined text-[14px]" aria-hidden="true">event</span>
                  8 Des 2026
                </span>
              </div>
            </div>
            
          </article>

          <!-- Task Card 2: PAPB -->
          <article data-task-card class="bg-surface-container rounded-lg border border-outline-variant p-3.5 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex items-start gap-2">
            <label class="flex items-center justify-center min-h-[44px] min-w-[44px] -ml-1.5 -mt-1.5 cursor-pointer shrink-0">
              <input type="checkbox" data-task-checkbox aria-label="Tandai selesai Kompresi Aset Ikon 192x192 &amp; 512x512" class="w-5 h-5 rounded-sm border-outline text-primary focus:ring-primary">
            </label>
            <div class="flex-1 min-w-0 flex flex-col gap-2 pt-0.5">
              <h2 class="font-title text-title-sm text-on-surface text-pretty" data-task-title data-design-text-token="title-sm">Kompresi Aset Ikon 192x192 &amp; 512x512</h2>
              <div class="flex flex-wrap items-center gap-2">
                <span data-task-tag class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md" data-design-text-token="label-md">PAPB</span>
                <span class="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  <span class="material-symbols-outlined text-[14px]" aria-hidden="true">event</span>
                  9 Des 2026
                </span>
              </div>
            </div>
            
          </article>

          <!-- Task Card 3: Selesai (Checked) -->
          <article data-task-card class="bg-surface-container-low rounded-lg border border-outline-variant p-3.5 flex items-start gap-2">
            <label class="flex items-center justify-center min-h-[44px] min-w-[44px] -ml-1.5 -mt-1.5 cursor-pointer shrink-0">
              <input type="checkbox" checked data-task-checkbox aria-label="Tandai belum selesai Susun Diagram Alur Pengguna SDLC" class="w-5 h-5 rounded-sm border-outline text-primary focus:ring-primary">
            </label>
            <div class="flex-1 min-w-0 flex flex-col gap-2 pt-0.5">
              <h2 class="font-body text-body-md text-on-surface-variant line-through text-pretty" data-task-title data-design-text-token="body-md">Susun Diagram Alur Pengguna SDLC</h2>
              <div class="flex flex-wrap items-center gap-2">
                <span data-task-tag class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-online-container text-on-status-online-container font-label text-label-md" data-design-text-token="label-md">Selesai</span>
              </div>
            </div>
            
          </article>

          <!-- Task Card 4: PAPB -->
          <article data-task-card class="bg-surface-container rounded-lg border border-outline-variant p-3.5 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex items-start gap-2">
            <label class="flex items-center justify-center min-h-[44px] min-w-[44px] -ml-1.5 -mt-1.5 cursor-pointer shrink-0">
              <input type="checkbox" data-task-checkbox aria-label="Tandai selesai Finalisasi Service Worker &amp; Caching" class="w-5 h-5 rounded-sm border-outline text-primary focus:ring-primary">
            </label>
            <div class="flex-1 min-w-0 flex flex-col gap-2 pt-0.5">
              <h2 class="font-title text-title-sm text-on-surface text-pretty" data-task-title data-design-text-token="title-sm">Finalisasi Service Worker &amp; Caching</h2>
              <div class="flex flex-wrap items-center gap-2">
                <span data-task-tag class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md" data-design-text-token="label-md">PAPB</span>
                <span class="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant tabular-nums" data-design-text-token="mono-sm">
                  <span class="material-symbols-outlined text-[14px]" aria-hidden="true">event</span>
                  10 Des 2026
                </span>
              </div>
            </div>
            
          </article>

        </div>
      </section>

      <!-- Panel 2: Tersimpan (Hidden by default) -->
      <section id="panel-tersimpan" aria-label="Pengumuman Tersimpan" class="hidden flex-col gap-3">
        <article class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md" data-design-text-token="label-md">Kemahasiswaan</span>
            <span class="material-symbols-outlined text-[20px] text-primary" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">bookmark</span>
          </div>
          <h2 class="font-title text-title-sm text-on-surface text-balance" data-design-text-token="title-sm">Pendaftaran Sidang Proposal Skripsi Gelombang 2</h2>
          <p class="font-body text-body-sm text-on-surface-variant text-pretty" data-design-text-token="body-sm">Verifikasi berkas administrasi dibuka hingga Jumat pukul 16:00.</p>
        </article>

        <article class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md" data-design-text-token="label-md">Akademik</span>
            <span class="material-symbols-outlined text-[20px] text-primary" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">bookmark</span>
          </div>
          <h2 class="font-title text-title-sm text-on-surface text-balance" data-design-text-token="title-sm">Jadwal Pengumpulan Proyek Akhir PWA</h2>
          <p class="font-body text-body-sm text-on-surface-variant text-pretty" data-design-text-token="body-sm">Batas akhir unggah tautan HTTPS &amp; laporan SDLC via Google Classroom.</p>
        </article>
      </section>

    </main>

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
          <a href="../jadwal/Jadwal.html" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">calendar_month</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Jadwal</span>
          </a>
        </li>
        <li>
          <a href="#tugas" aria-current="page" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">task_alt</span>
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
    // Segmented control tab switching
    const tugasTabs = document.querySelectorAll('[data-tugas-tab]');
    const panelDaftar = document.getElementById('panel-daftar');
    const panelTersimpan = document.getElementById('panel-tersimpan');

    tugasTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.tugasTab;
        tugasTabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute('aria-selected', String(active));
          t.classList.toggle('bg-surface-container', active);
          t.classList.toggle('text-primary', active);
          t.classList.toggle('shadow-[0_1px_4px_rgba(15,23,42,0.08)]', active);
          t.classList.toggle('text-on-surface-variant', !active);
        });
        if (key === 'daftar') {
          panelDaftar.classList.remove('hidden');
          panelTersimpan.classList.add('hidden');
          panelTersimpan.classList.remove('flex');
        } else {
          panelDaftar.classList.add('hidden');
          panelTersimpan.classList.remove('hidden');
          panelTersimpan.classList.add('flex');
        }
      });
    });

    // Task count & interactive toggles
    const taskList = document.getElementById('task-list');
    const tabDaftarLabel = document.getElementById('tab-daftar-label');

    function updateTaskCount() {
      const count = taskList.querySelectorAll('[data-task-card]').length;
      tabDaftarLabel.textContent = `Daftar Tugas (${count})`;
    }

    function bindTaskCard(card) {
      const cb = card.querySelector('[data-task-checkbox]');
      const title = card.querySelector('[data-task-title]');
      const tag = card.querySelector('[data-task-tag]');
      const del = card.querySelector('[data-delete-task]');

      cb.addEventListener('change', () => {
        if (cb.checked) {
          card.classList.remove('bg-surface-container', 'shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)]');
          card.classList.add('bg-surface-container-low');
          title.classList.add('line-through', 'text-on-surface-variant');
          title.classList.remove('text-on-surface');
          if (!tag.dataset.origClass) {
            tag.dataset.origClass = tag.className;
            tag.dataset.origText = tag.textContent;
          }
          tag.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-online-container text-on-status-online-container font-label text-label-md';
          tag.textContent = 'Selesai';
        } else {
          card.classList.add('bg-surface-container', 'shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)]');
          card.classList.remove('bg-surface-container-low');
          title.classList.remove('line-through', 'text-on-surface-variant');
          title.classList.add('text-on-surface');
          if (tag.dataset.origClass) {
            tag.className = tag.dataset.origClass;
            tag.textContent = tag.dataset.origText;
          }
        }
      });

      del.addEventListener('click', () => {
        card.remove();
        updateTaskCount();
      });
    }

    taskList.querySelectorAll('[data-task-card]').forEach(bindTaskCard);

    // Quick add task
    const addForm = document.getElementById('add-task-form');
    const newTaskInput = document.getElementById('new-task-input');
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = newTaskInput.value.trim();
      if (!text) return;
      const card = document.createElement('article');
      card.setAttribute('data-task-card', '');
      card.className = 'bg-surface-container rounded-lg border border-outline-variant p-3.5 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex items-start gap-2';
      card.innerHTML = `
        <label class="flex items-center justify-center min-h-[44px] min-w-[44px] -ml-1.5 -mt-1.5 cursor-pointer shrink-0">
          <input type="checkbox" data-task-checkbox class="w-5 h-5 rounded-sm border-outline text-primary focus:ring-primary">
        </label>
        <div class="flex-1 min-w-0 flex flex-col gap-2 pt-0.5">
          <h2 class="font-title text-title-sm text-on-surface text-pretty" data-task-title data-design-text-token="title-sm"></h2>
          <div class="flex flex-wrap items-center gap-2">
            <span data-task-tag class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md" data-design-text-token="label-md">Tugas Baru</span>
          </div>
        </div>
        <button type="button" data-delete-task aria-label="Hapus tugas" class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-1.5 -mt-1.5 rounded-full text-on-surface-variant hover:bg-error/10 hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change shrink-0">
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">delete</span>
        </button>
      `;
      card.querySelector('[data-task-title]').textContent = text;
      taskList.prepend(card);
      bindTaskCard(card);
      newTaskInput.value = '';
      updateTaskCount();
    });
  </script>


</body></html>