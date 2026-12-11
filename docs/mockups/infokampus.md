<!DOCTYPE html><html lang="id"><head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Info Kampus — KampusKu | STIKOM Poltek Cirebon</title>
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

    <!-- Top Header + Search Bar -->
    <header class="sticky top-0 z-20 bg-surface-container border-b border-outline-variant px-4 pt-3 pb-3 flex flex-col gap-3">
      <div class="flex flex-col min-w-0">
        <h1 class="font-headline text-headline-sm text-on-surface tracking-tight min-w-0" data-design-text-token="headline-sm">Informasi &amp; Layanan</h1>
        <p class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">STIKOM Poltek Cirebon</p>
      </div>

      <div class="relative flex items-center">
        <span class="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-3 pointer-events-none" aria-hidden="true">search</span>
        <label for="search-info" class="sr-only">Cari pengumuman atau kontak bagian</label>
        <input id="search-info" type="search" placeholder="Cari pengumuman atau kontak bagian..." class="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-md bg-surface-container-low border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-md focus:bg-surface-container focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none">
      </div>
    </header>

    <!-- Category Filter Chips -->
    

    <!-- Main Content -->
    <main class="flex-1 flex flex-col gap-6 px-4 pt-5">

      <!-- Section 1: Papan Pengumuman -->
      <section id="section-pengumuman" aria-labelledby="papan-heading" class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <h2 id="papan-heading" class="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">Papan Pengumuman</h2>
          <span class="font-label text-label-md text-on-secondary-container" data-design-text-token="label-md">Terbaru</span>
        </div>

        <div class="flex flex-col gap-3">
          <!-- Announcement 1 -->
          <!-- COMPONENT: card-interactive -->
          <article data-info-card data-category="akademik" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <!-- COMPONENT: badge-status -->
                <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                  <span class="font-label text-label-md" data-design-text-token="label-md">Akademik</span>
                </span>
                <time datetime="2026-12-07" class="font-mono text-mono-sm text-on-surface-variant tabular-nums" data-design-text-token="mono-sm">7 Des 2026</time>
              </div>
              <button type="button" aria-label="Simpan pengumuman Jadwal Pengumpulan Proyek Akhir PWA" aria-pressed="false" data-bookmark-btn class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 -my-2 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
                <span class="material-symbols-outlined text-[22px]" aria-hidden="true">bookmark</span>
              </button>
            </div>
            <h3 class="font-title text-title-sm text-on-surface text-balance" data-design-text-token="title-sm">Jadwal Pengumpulan Proyek Akhir PWA</h3>
            <p class="font-body text-body-sm text-on-surface-variant text-pretty" data-design-text-token="body-sm">Batas akhir unggah tautan HTTPS &amp; laporan SDLC via Google Classroom.</p>
          </article>

          <!-- Announcement 2 -->
          <article data-info-card data-category="keuangan" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span data-component-id="badge-status-warning" data-component-type="badge" data-component-variant="warning" role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-status-deadline-container text-on-status-deadline-container">
                  <span class="font-label text-label-md" data-design-text-token="label-md">Keuangan</span>
                </span>
                <time datetime="2026-12-05" class="font-mono text-mono-sm text-on-surface-variant tabular-nums" data-design-text-token="mono-sm">5 Des 2026</time>
              </div>
              <button type="button" aria-label="Simpan pengumuman Batas Pembayaran UKT &amp; Herregistrasi Genap" aria-pressed="false" data-bookmark-btn class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 -my-2 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
                <span class="material-symbols-outlined text-[22px]" aria-hidden="true">bookmark</span>
              </button>
            </div>
            <h3 class="font-title text-title-sm text-on-surface text-balance" data-design-text-token="title-sm">Batas Pembayaran UKT &amp; Herregistrasi Genap</h3>
            <p class="font-body text-body-sm text-on-surface-variant text-pretty" data-design-text-token="body-sm">Pembayaran melalui Virtual Account atau loket Bagian Keuangan sebelum 15 Desember.</p>
          </article>

          <!-- Announcement 3 -->
          <article data-info-card data-category="akademik" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                  <span class="font-label text-label-md" data-design-text-token="label-md">Akademik</span>
                </span>
                <time datetime="2026-12-03" class="font-mono text-mono-sm text-on-surface-variant tabular-nums" data-design-text-token="mono-sm">3 Des 2026</time>
              </div>
              <button type="button" aria-label="Simpan pengumuman Pendaftaran Sidang Proposal Skripsi Gelombang 2" aria-pressed="true" data-bookmark-btn class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 -my-2 rounded-full text-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
                <span class="material-symbols-outlined text-[22px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">bookmark</span>
              </button>
            </div>
            <h3 class="font-title text-title-sm text-on-surface text-balance" data-design-text-token="title-sm">Pendaftaran Sidang Proposal Skripsi Gelombang 2</h3>
            <p class="font-body text-body-sm text-on-surface-variant text-pretty" data-design-text-token="body-sm">Verifikasi berkas administrasi dibuka hingga Jumat pukul 16:00 di ruang BAAK.</p>
          </article>
        </div>
      </section>

      <!-- Section 2: Direktori Kontak Cepat -->
      <section id="section-kontak" aria-labelledby="kontak-heading" class="flex flex-col gap-3">
        <div class="flex items-center justify-between gap-2">
          <h2 id="kontak-heading" class="font-headline text-headline-sm text-on-surface" data-design-text-token="headline-sm">Direktori Kontak Cepat</h2>
          <span class="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">3 Layanan</span>
        </div>

        <div class="bg-surface-container rounded-lg border border-outline-variant shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)] divide-y divide-outline-variant overflow-hidden">
          <!-- Contact 1 -->
          <div data-contact-row class="flex items-center justify-between gap-3 px-4 py-3.5">
            <div class="flex flex-col gap-0.5 min-w-0">
              <h3 class="font-title text-title-sm text-on-surface" data-design-text-token="title-sm">BAAK (Administrasi Akademik)</h3>
              <p class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">Layanan KRS, Transkrip &amp; Jadwal</p>
            </div>
            <a href="tel:+62231000101" class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md bg-status-online-container text-on-status-online-container hover:bg-emerald-online/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change shrink-0">
              <span class="material-symbols-outlined text-[18px] text-emerald-online" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">call</span>
              <span class="font-label text-label-md whitespace-nowrap" data-design-text-token="label-md">Hubungi</span>
            </a>
          </div>

          <!-- Contact 2 -->
          <div data-contact-row class="flex items-center justify-between gap-3 px-4 py-3.5">
            <div class="flex flex-col gap-0.5 min-w-0">
              <h3 class="font-title text-title-sm text-on-surface" data-design-text-token="title-sm">Bagian Keuangan &amp; Kemahasiswaan</h3>
              <p class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">Informasi Pembayaran &amp; Beasiswa</p>
            </div>
            <a href="tel:+62231000102" class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md bg-status-online-container text-on-status-online-container hover:bg-emerald-online/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change shrink-0">
              <span class="material-symbols-outlined text-[18px] text-emerald-online" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">call</span>
              <span class="font-label text-label-md whitespace-nowrap" data-design-text-token="label-md">Hubungi</span>
            </a>
          </div>

          <!-- Contact 3 -->
          <div data-contact-row class="flex items-center justify-between gap-3 px-4 py-3.5">
            <div class="flex flex-col gap-0.5 min-w-0">
              <h3 class="font-title text-title-sm text-on-surface" data-design-text-token="title-sm">UPT Lab Komputer</h3>
              <p class="font-body text-body-sm text-on-surface-variant" data-design-text-token="body-sm">Peminjaman Ruang &amp; Infrastruktur</p>
            </div>
            <a href="tel:+62231000103" class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md bg-status-online-container text-on-status-online-container hover:bg-emerald-online/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change shrink-0">
              <span class="material-symbols-outlined text-[18px] text-emerald-online" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">call</span>
              <span class="font-label text-label-md whitespace-nowrap" data-design-text-token="label-md">Hubungi</span>
            </a>
          </div>
        </div>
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
          <a href="../tugas/Tugas.html" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-on-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">task_alt</span>
            <span class="font-label text-label-md" data-design-text-token="label-md">Tugas</span>
          </a>
        </li>
        <li>
          <a href="#info-kampus" aria-current="page" class="flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 rounded-md text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <span class="material-symbols-outlined text-[24px]" style="font-variation-settings: &#39;FILL&#39; 1;" aria-hidden="true">campaign</span>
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

    // Category filter & search
    const chips = document.querySelectorAll('[data-filter-chip]');
    const infoCards = document.querySelectorAll('[data-info-card]');
    const contactRows = document.querySelectorAll('[data-contact-row]');
    const secPengumuman = document.getElementById('section-pengumuman');
    const secKontak = document.getElementById('section-kontak');
    const searchInput = document.getElementById('search-info');

    let activeCategory = 'semua';

    function applyFilter() {
      const q = searchInput.value.trim().toLowerCase();

      let visibleCards = 0;
      infoCards.forEach((card) => {
        const cat = card.dataset.category;
        const matchesCat = activeCategory === 'semua' || activeCategory === cat;
        const matchesQuery = !q || card.textContent.toLowerCase().includes(q);
        const show = matchesCat && matchesQuery && activeCategory !== 'kontak';
        card.classList.toggle('hidden', !show);
        if (show) visibleCards++;
      });
      secPengumuman.classList.toggle('hidden', visibleCards === 0);

      let visibleContacts = 0;
      contactRows.forEach((row) => {
        const matchesCat = activeCategory === 'semua' || activeCategory === 'kontak';
        const matchesQuery = !q || row.textContent.toLowerCase().includes(q);
        const show = matchesCat && matchesQuery;
        row.classList.toggle('hidden', !show);
        if (show) visibleContacts++;
      });
      secKontak.classList.toggle('hidden', visibleContacts === 0);
    }

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCategory = chip.dataset.filterChip;
        chips.forEach((c) => {
          const active = c === chip;
          c.setAttribute('aria-selected', String(active));
          c.classList.toggle('bg-primary', active);
          c.classList.toggle('text-on-primary', active);
          c.classList.toggle('bg-surface-container-low', !active);
          c.classList.toggle('text-on-surface-variant', !active);
        });
        applyFilter();
      });
    });

    searchInput.addEventListener('input', applyFilter);
  </script>


</body></html>