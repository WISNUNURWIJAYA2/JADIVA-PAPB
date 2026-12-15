import {
  seedInitialSchedules,
  seedInitialTasks,
  getSchedulesByDay,
  addSchedule,
  deleteSchedule,
  getAllTasks,
  addTask,
  toggleTaskStatus,
  deleteTask,
  getAllBookmarks,
  toggleBookmark
} from "./db.js";
import {
  renderHomeSchedules,
  renderHomeAnnouncements,
  renderHomeTasks,
  renderSchedules,
  renderAnnouncements,
  renderSavedAnnouncements,
  renderTasks,
  renderContacts,
  formatFullIndonesianDate,
  showToast
} from "./ui.js";

const DEFAULT_CONTACTS = [
  {
    id: "baak",
    unit: "BAAK (Administrasi Akademik)",
    description: "Layanan KRS, Transkrip & Jadwal",
    phone: "+62231486200",
    phoneDisplay: "+62 231 486200",
    email: "baak@stikompoltek.ac.id"
  },
  {
    id: "keuangan",
    unit: "Bagian Keuangan & Kemahasiswaan",
    description: "Informasi Pembayaran & Beasiswa",
    phone: "+62231486201",
    phoneDisplay: "+62 231 486201",
    email: "keuangan@stikompoltek.ac.id"
  },
  {
    id: "labkom",
    unit: "UPT Lab Komputer",
    description: "Peminjaman Ruang & Infrastruktur",
    phone: "+62231486202",
    phoneDisplay: "+62 231 486202",
    email: "labkom@stikompoltek.ac.id"
  },
  {
    id: "perpustakaan",
    unit: "Perpustakaan & Repositori",
    description: "Bebas Pustaka & Jurnal Akademik",
    phone: "+62231486203",
    phoneDisplay: "+62 231 486203",
    email: "perpustakaan@stikompoltek.ac.id"
  }
];

const state = {
  activeTab: "home",
  activeDay: "Semua",
  activeCategory: "Semua",
  activeTugasTab: "daftar",
  taskFilter: "all", // 'all' | 'pending' | 'done'
  searchQuery: "",
  announcements: [],
  contacts: [...DEFAULT_CONTACTS],
  bookmarks: [],
  bookmarkedIds: new Set(),
  deferredInstallPrompt: null,
  activeContact: null,
  simulatedOffline: null
};

const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

function formatIndonesianDate(date) {
  return `${DAY_NAMES[date.getDay()]}, ${date.getDate()} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
}

function isAppOnline() {
  if (state.simulatedOffline !== null) {
    return !state.simulatedOffline;
  }
  return navigator.onLine;
}

function updateNetworkStatus(showBannerToast = false) {
  const toggleBtn = document.getElementById("network-status");
  const label = document.getElementById("network-status-label");
  const thumb = document.getElementById("network-status-thumb");
  const dot = document.getElementById("network-status-dot");
  const banner = document.getElementById("network-banner");
  const bannerText = document.getElementById("network-banner-text");
  const isOnline = isAppOnline();

  if (toggleBtn && label && thumb && dot) {
    toggleBtn.setAttribute("aria-checked", String(isOnline));
    toggleBtn.setAttribute(
      "aria-label",
      isOnline
        ? "Status jaringan: online. Ketuk untuk simulasi mode offline"
        : "Status jaringan: offline. Ketuk untuk simulasi mode online"
    );

    toggleBtn.classList.toggle("bg-emerald-600", isOnline);
    toggleBtn.classList.toggle("bg-red-600", !isOnline);

    label.textContent = isOnline ? "online" : "offline";
    label.classList.toggle("justify-start", isOnline);
    label.classList.toggle("pl-2", isOnline);
    label.classList.toggle("justify-end", !isOnline);
    label.classList.toggle("pr-2", !isOnline);

    thumb.classList.toggle("translate-x-[52px]", isOnline);
    thumb.classList.toggle("border-emerald-300", isOnline);
    thumb.classList.toggle("translate-x-0", !isOnline);
    thumb.classList.toggle("border-red-300", !isOnline);

    dot.classList.toggle("bg-emerald-600", isOnline);
    dot.classList.toggle("bg-red-600", !isOnline);
  }

  if (banner && bannerText) {
    bannerText.textContent = isOnline
      ? "Mode Online"
      : "Mode Offline — Menampilkan data tersimpan";
    banner.classList.toggle("hidden", isOnline);
    banner.classList.toggle("flex", !isOnline);
  }

  if (showBannerToast) {
    showToast(isOnline ? "Mode Online" : "Mode Offline — Menampilkan data tersimpan");
  }
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll("[data-view]").forEach((section) => {
    const isMatch = section.dataset.view === tabName;
    section.classList.toggle("hidden", !isMatch);
    section.classList.toggle("flex", isMatch);
  });

  document.querySelectorAll("[data-nav-tab]").forEach((btn) => {
    const isActive = btn.dataset.navTab === tabName;
    btn.setAttribute("aria-current", isActive ? "page" : "false");
    btn.classList.toggle("text-secondary", isActive);
    btn.classList.toggle("text-on-surface-variant", !isActive);
  });
}

function switchTugasSubTab(subTab) {
  state.activeTugasTab = subTab;
  document.querySelectorAll("[data-tugas-tab]").forEach((tab) => {
    const active = tab.dataset.tugasTab === subTab;
    tab.setAttribute("aria-selected", String(active));
    tab.classList.toggle("bg-surface-container", active);
    tab.classList.toggle("text-secondary", active);
    tab.classList.toggle("shadow-sm", active);
    tab.classList.toggle("text-on-surface-variant", !active);
  });

  const panelDaftar = document.getElementById("panel-daftar");
  const panelTersimpan = document.getElementById("panel-tersimpan");
  if (panelDaftar && panelTersimpan) {
    const showDaftar = subTab === "daftar";
    panelDaftar.classList.toggle("hidden", !showDaftar);
    panelDaftar.classList.toggle("flex", showDaftar);
    panelTersimpan.classList.toggle("hidden", showDaftar);
    panelTersimpan.classList.toggle("flex", !showDaftar);
  }
}

async function refreshHome() {
  const todayDay = DAY_NAMES[new Date().getDay()];
  const todaySchedules = await getSchedulesByDay(todayDay);
  const homeSchedContainer = document.getElementById("home-schedule-list");
  const homeSchedCount = document.getElementById("home-schedule-count");
  if (homeSchedCount) {
    homeSchedCount.textContent = `${todaySchedules.length} Mata Kuliah`;
  }
  if (homeSchedContainer) {
    renderHomeSchedules(homeSchedContainer, todaySchedules);
  }

  const homeAnnContainer = document.getElementById("home-announcement-list");
  if (homeAnnContainer) {
    renderHomeAnnouncements(homeAnnContainer, state.announcements, state.bookmarkedIds, handleToggleBookmark);
  }

  const tasks = await getAllTasks();
  const doneCount = tasks.filter((t) => Boolean(t.isCompleted)).length;
  const homeTaskCounter = document.getElementById("home-task-counter");
  if (homeTaskCounter) {
    homeTaskCounter.textContent = `${doneCount}/${tasks.length} Selesai`;
  }
  const homeTaskContainer = document.getElementById("home-task-list");
  if (homeTaskContainer) {
    renderHomeTasks(homeTaskContainer, tasks, async (id, currentStatus) => {
      await toggleTaskStatus(id, currentStatus);
      await Promise.all([refreshTasks(), refreshHome()]);
    });
  }
}

async function refreshSchedules() {
  const container = document.getElementById("schedule-list");
  const schedules = await getSchedulesByDay(state.activeDay);
  const dayTitle = document.getElementById("schedule-day-title");
  const dayCount = document.getElementById("schedule-day-count");
  if (dayTitle) {
    dayTitle.textContent = state.activeDay === "Semua" ? "Semua Jadwal" : `Hari ${state.activeDay}`;
  }
  if (dayCount) {
    dayCount.textContent = `${schedules.length} Mata Kuliah`;
  }
  if (container) {
    renderSchedules(container, schedules, async (id) => {
      await deleteSchedule(id);
      showToast("Jadwal berhasil dihapus.");
      await Promise.all([refreshSchedules(), refreshHome()]);
    });
  }
}

async function handleToggleBookmark(id) {
  const target =
    state.announcements.find((a) => a.id === id) ||
    state.bookmarks.find((b) => b.id === id);
  if (!target) return;

  const saved = await toggleBookmark(target);
  if (saved) {
    showToast("Pengumuman disimpan untuk akses luring.");
  } else {
    showToast("Pengumuman dihapus dari simpanan.");
  }
  await syncBookmarksAndRender();
}

async function syncBookmarksAndRender() {
  state.bookmarks = await getAllBookmarks();
  state.bookmarkedIds = new Set(state.bookmarks.map((b) => b.id));
  const tabTersimpanLabel = document.getElementById("tab-tersimpan-label");
  if (tabTersimpanLabel) {
    tabTersimpanLabel.textContent = `Tersimpan (${state.bookmarks.length})`;
  }
  const savedContainer = document.getElementById("saved-announcements-list");
  if (savedContainer) {
    renderSavedAnnouncements(savedContainer, state.bookmarks, handleToggleBookmark);
  }
  refreshCampusInfoUI();
  const homeAnnContainer = document.getElementById("home-announcement-list");
  if (homeAnnContainer) {
    renderHomeAnnouncements(homeAnnContainer, state.announcements, state.bookmarkedIds, handleToggleBookmark);
  }
}

async function loadAnnouncements() {
  if (!isAppOnline()) {
    state.announcements = await getAllBookmarks();
    await syncBookmarksAndRender();
    return;
  }

  try {
    const response = await fetch("./data/announcements.json");
    if (response.ok) {
      state.announcements = await response.json();
    }
  } catch (error) {
    console.warn("Offline mode: membaca pengumuman tersimpan dari IndexedDB.", error);
    state.announcements = await getAllBookmarks();
  }

  await syncBookmarksAndRender();
}

function openContactModal(contact) {
  const contactModal = document.getElementById("contact-modal");
  state.activeContact = contact;
  document.getElementById("modal-contact-title").textContent = contact.unit;
  document.getElementById("modal-contact-desc").textContent = contact.description;
  document.getElementById("modal-contact-email").textContent = contact.email;
  document.getElementById("modal-contact-phone-display").textContent = contact.phoneDisplay;
  document.getElementById("modal-contact-tel").setAttribute("href", `tel:${contact.phone}`);
  const waDigits = contact.phone.replace(/\D/g, "");
  document.getElementById("modal-contact-wa").setAttribute("href", `https://wa.me/${waDigits}`);
  contactModal?.classList.remove("hidden");
}

async function loadContacts() {
  try {
    const response = await fetch("./data/contacts.json");
    if (response.ok) {
      state.contacts = await response.json();
    }
  } catch {
    state.contacts = [...DEFAULT_CONTACTS];
  }
  refreshCampusInfoUI();
}

function refreshCampusInfoUI() {
  const annContainer = document.getElementById("announcement-list");
  const contactContainer = document.getElementById("contact-list");
  const secPengumuman = document.getElementById("section-pengumuman");
  const secKontak = document.getElementById("section-kontak");
  const contactCount = document.getElementById("contact-count");
  const emptyState = document.getElementById("campus-empty-state");
  const query = state.searchQuery.trim().toLowerCase();

  let visibleAnnCount = 0;
  let visibleContactCount = 0;

  // Filter announcements
  if (annContainer && secPengumuman) {
    if (state.activeCategory === "Kontak") {
      secPengumuman.classList.add("hidden");
    } else {
      const filtered = state.announcements.filter((item) => {
        const matchCategory = state.activeCategory === "Semua" || item.category === state.activeCategory;
        const matchQuery =
          !query ||
          item.title.toLowerCase().includes(query) ||
          (item.summary && item.summary.toLowerCase().includes(query)) ||
          item.content.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          (item.author && item.author.toLowerCase().includes(query));
        return matchCategory && matchQuery;
      });
      visibleAnnCount = filtered.length;
      secPengumuman.classList.toggle("hidden", visibleAnnCount === 0);
      renderAnnouncements(annContainer, filtered, state.bookmarkedIds, handleToggleBookmark);
    }
  }

  // Filter & render contact directory dynamically
  if (secKontak && contactContainer) {
    const showContactsSection = state.activeCategory === "Semua" || state.activeCategory === "Kontak";
    const filteredContacts = showContactsSection
      ? state.contacts.filter((contact) => {
          return (
            !query ||
            contact.unit.toLowerCase().includes(query) ||
            contact.description.toLowerCase().includes(query) ||
            contact.email.toLowerCase().includes(query) ||
            contact.phoneDisplay.toLowerCase().includes(query)
          );
        })
      : [];

    visibleContactCount = filteredContacts.length;
    secKontak.classList.toggle("hidden", visibleContactCount === 0);
    if (contactCount) {
      contactCount.textContent = `${visibleContactCount} Layanan`;
    }
    renderContacts(contactContainer, filteredContacts, openContactModal);
  }

  if (emptyState) {
    const isAllEmpty = visibleAnnCount === 0 && visibleContactCount === 0;
    emptyState.classList.toggle("hidden", !isAllEmpty);
  }
}

async function tampilkanNotifikasi(judul, pesan) {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return false;
  }

  const options = {
    body: pesan,
    icon: "./assets/icons/icon-192x192.png",
    badge: "./assets/icons/icon-192x192.png",
    tag: "sikampus-reminder"
  };

  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.getRegistration();
      if (registration && registration.active) {
        await registration.showNotification(judul, options);
        return true;
      }
    } catch (error) {
      console.warn("Service Worker notification fallback:", error);
    }
  }

  new Notification(judul, options);
  return true;
}

async function buildAcademicReminder() {
  const now = new Date();
  const todayDay = DAY_NAMES[now.getDay()];
  const currentHHMM = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  const [todaySchedules, tasks] = await Promise.all([
    getSchedulesByDay(todayDay),
    getAllTasks()
  ]);

  const upcomingClass =
    todaySchedules.find((item) => item.timeEnd >= currentHHMM) || todaySchedules[0] || null;
  const pendingTasks = tasks.filter((task) => !task.isCompleted);

  if (upcomingClass && pendingTasks.length > 0) {
    return {
      judul: "Pengingat Jadwal & Tugas KampusKu",
      pesan: `Hari ini: ${upcomingClass.courseName} (${upcomingClass.timeStart} WIB, ${upcomingClass.room}). Terdapat ${pendingTasks.length} tugas belum selesai.`
    };
  }

  if (upcomingClass) {
    return {
      judul: `Jadwal Kuliah ${todayDay}`,
      pesan: `${upcomingClass.courseName} pukul ${upcomingClass.timeStart}–${upcomingClass.timeEnd} WIB di ${upcomingClass.room}.`
    };
  }

  if (pendingTasks.length > 0) {
    const nearest = pendingTasks[0];
    return {
      judul: `Ringkasan Tugas (${pendingTasks.length} Belum Selesai)`,
      pesan: `Tugas terdekat: ${nearest.title} • Tenggat ${formatFullIndonesianDate(nearest.dueDate)}.`
    };
  }

  return {
    judul: "KampusKu Siap Digunakan",
    pesan: "Tidak ada jadwal kuliah hari ini dan semua tugas sudah selesai."
  };
}

async function refreshTasks() {
  const container = document.getElementById("task-list");
  const allTasks = await getAllTasks();
  const tabDaftarLabel = document.getElementById("tab-daftar-label");
  if (tabDaftarLabel) {
    tabDaftarLabel.textContent = `Daftar Tugas (${allTasks.length})`;
  }

  const filteredTasks = allTasks.filter((t) => {
    if (state.taskFilter === "pending") return !t.isCompleted;
    if (state.taskFilter === "done") return Boolean(t.isCompleted);
    return true;
  });

  if (container) {
    renderTasks(
      container,
      filteredTasks,
      async (id, currentStatus) => {
        await toggleTaskStatus(id, currentStatus);
        await Promise.all([refreshTasks(), refreshHome()]);
      },
      async (id) => {
        await deleteTask(id);
        showToast("Tugas berhasil dihapus.");
        await Promise.all([refreshTasks(), refreshHome()]);
      }
    );
  }
}

function updateInstallButtonsVisibility(visible) {
  document.querySelectorAll("[data-install-btn]").forEach((btn) => {
    btn.classList.toggle("hidden", !visible);
  });
}

function bindEvents() {
  document.querySelectorAll("[data-nav-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.navTab));
  });

  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
  });

  document.querySelectorAll("[data-tugas-tab]").forEach((tab) => {
    tab.addEventListener("click", () => switchTugasSubTab(tab.dataset.tugasTab));
  });

  // Simpan Offline button on Jadwal tab
  const offlineBtn = document.getElementById("offline-save-btn");
  const offlineIcon = document.getElementById("offline-save-icon");
  const offlineLabel = document.getElementById("offline-save-label");
  if (localStorage.getItem("sikampus_schedule_offline") === "1" && offlineBtn && offlineIcon && offlineLabel) {
    offlineBtn.setAttribute("aria-pressed", "true");
    offlineBtn.classList.remove("bg-surface-container-low", "text-on-surface");
    offlineBtn.classList.add("bg-status-online-container", "text-on-status-online-container");
    offlineIcon.classList.remove("text-primary");
    offlineIcon.classList.add("text-emerald-online");
    offlineLabel.textContent = "Tersimpan";
  }

  offlineBtn?.addEventListener("click", async () => {
    const saved = offlineBtn.getAttribute("aria-pressed") === "true";
    const next = !saved;
    offlineBtn.setAttribute("aria-pressed", String(next));
    if (next) {
      await seedInitialSchedules();
      localStorage.setItem("sikampus_schedule_offline", "1");
      offlineBtn.classList.remove("bg-surface-container-low", "text-on-surface");
      offlineBtn.classList.add("bg-status-online-container", "text-on-status-online-container");
      offlineIcon?.classList.remove("text-primary");
      offlineIcon?.classList.add("text-emerald-online");
      if (offlineLabel) offlineLabel.textContent = "Tersimpan";
      showToast("Jadwal tersimpan di perangkat untuk akses offline.");
    } else {
      localStorage.removeItem("sikampus_schedule_offline");
      offlineBtn.classList.remove("bg-status-online-container", "text-on-status-online-container");
      offlineBtn.classList.add("bg-surface-container-low", "text-on-surface");
      offlineIcon?.classList.remove("text-emerald-online");
      offlineIcon?.classList.add("text-primary");
      if (offlineLabel) offlineLabel.textContent = "Simpan Offline";
      showToast("Status simpan offline dinonaktifkan.");
    }
  });

  // Day filter tabs
  document.querySelectorAll("[data-day-filter]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      state.activeDay = btn.dataset.dayFilter;
      document.querySelectorAll("[data-day-filter]").forEach((chip) => {
        const active = chip.dataset.dayFilter === state.activeDay;
        chip.setAttribute("aria-selected", String(active));
        chip.className = active
          ? "inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-secondary text-on-secondary text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
          : "inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container text-xs font-semibold whitespace-nowrap shrink-0 transition-colors";
      });
      await refreshSchedules();
    });
  });

  // Schedule Modal
  const scheduleForm = document.getElementById("schedule-form");
  const scheduleModal = document.getElementById("schedule-modal");
  document.getElementById("open-schedule-modal")?.addEventListener("click", () => {
    const todayDay = DAY_NAMES[new Date().getDay()];
    const daySelect = document.getElementById("sched-day");
    if (daySelect && todayDay !== "Minggu") {
      daySelect.value = todayDay;
    }
    scheduleModal?.classList.remove("hidden");
  });
  document.getElementById("close-schedule-modal")?.addEventListener("click", () => {
    scheduleModal?.classList.add("hidden");
  });

  scheduleForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(scheduleForm);
    await addSchedule({
      day: formData.get("day"),
      courseCode: formData.get("courseCode") || "MK",
      courseName: formData.get("courseName"),
      sks: Number(formData.get("sks")) || 3,
      timeStart: formData.get("timeStart"),
      timeEnd: formData.get("timeEnd"),
      room: formData.get("room"),
      lecturer: formData.get("lecturer")
    });
    scheduleForm.reset();
    scheduleModal?.classList.add("hidden");
    showToast("Jadwal kuliah ditambahkan.");
    await Promise.all([refreshSchedules(), refreshHome()]);
  });

  // Task Modal, Date Placeholder Behavior & Filter
  const taskModal = document.getElementById("task-modal");
  const taskForm = document.getElementById("task-form");
  const taskDueInput = document.getElementById("task-due");

  taskDueInput?.addEventListener("focus", () => {
    taskDueInput.type = "date";
  });
  taskDueInput?.addEventListener("click", () => {
    taskDueInput.type = "date";
  });
  taskDueInput?.addEventListener("blur", () => {
    if (!taskDueInput.value) {
      taskDueInput.type = "text";
    }
  });

  document.getElementById("open-task-modal")?.addEventListener("click", () => {
    if (taskDueInput && !taskDueInput.value) {
      taskDueInput.type = "text";
    }
    taskModal?.classList.remove("hidden");
  });
  document.getElementById("close-task-modal")?.addEventListener("click", () => {
    taskModal?.classList.add("hidden");
  });

  taskForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(taskForm);
    await addTask({
      title: formData.get("title"),
      courseName: formData.get("courseName"),
      dueDate: formData.get("dueDate"),
      priority: formData.get("priority")
    });
    taskForm.reset();
    if (taskDueInput) taskDueInput.type = "text";
    taskModal?.classList.add("hidden");
    showToast("Tugas kuliah disimpan.");
    await Promise.all([refreshTasks(), refreshHome()]);
  });

  document.getElementById("task-filter-btn")?.addEventListener("click", async () => {
    const order = ["all", "pending", "done"];
    const labels = {
      all: "Menampilkan semua tugas",
      pending: "Menampilkan tugas belum selesai",
      done: "Menampilkan tugas selesai"
    };
    const nextIdx = (order.indexOf(state.taskFilter) + 1) % order.length;
    state.taskFilter = order[nextIdx];
    showToast(labels[state.taskFilter]);
    await refreshTasks();
  });

  // Search & Category filter in Info Kampus
  document.getElementById("announcement-search")?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    refreshCampusInfoUI();
  });

  document.querySelectorAll("[data-category-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.categoryFilter;
      document.querySelectorAll("[data-category-filter]").forEach((chip) => {
        const active = chip.dataset.categoryFilter === state.activeCategory;
        chip.setAttribute("aria-selected", String(active));
        chip.className = active
          ? "inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-secondary text-on-secondary text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
          : "inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container text-xs font-semibold whitespace-nowrap shrink-0 transition-colors";
      });
      refreshCampusInfoUI();
    });
  });

  // Bell Notification Button
  document.getElementById("bell-notif-btn")?.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      showToast("Browser ini tidak mendukung notifikasi lokal.");
      return;
    }

    let permission = Notification.permission;
    if (permission === "default") {
      permission = await Notification.requestPermission();
    }

    if (permission === "granted") {
      const { judul, pesan } = await buildAcademicReminder();
      await tampilkanNotifikasi(judul, pesan);
      showToast("Notifikasi pengingat dikirim.");
    } else if (permission === "denied") {
      showToast("Izin notifikasi ditolak di pengaturan browser.");
    } else {
      showToast("Izin notifikasi belum diberikan.");
    }
  });

  // Contact Detail Modal close & copy actions
  const contactModal = document.getElementById("contact-modal");

  document.getElementById("close-contact-modal")?.addEventListener("click", () => {
    contactModal?.classList.add("hidden");
  });

  document.getElementById("modal-copy-email")?.addEventListener("click", async () => {
    if (!state.activeContact) return;
    try {
      await navigator.clipboard.writeText(state.activeContact.email);
      showToast(`Disalin: ${state.activeContact.email}`);
    } catch {
      showToast("Gagal menyalin email.");
    }
  });

  document.getElementById("modal-copy-phone")?.addEventListener("click", async () => {
    if (!state.activeContact) return;
    try {
      await navigator.clipboard.writeText(state.activeContact.phoneDisplay);
      showToast(`Disalin: ${state.activeContact.phoneDisplay}`);
    } catch {
      showToast("Gagal menyalin nomor.");
    }
  });

  // Close modals on backdrop click
  [scheduleModal, taskModal, contactModal].forEach((modal) => {
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  });

  // PWA Install Prompt
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    updateInstallButtonsVisibility(true);
  });

  document.querySelectorAll("[data-install-btn]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      const { outcome } = await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      updateInstallButtonsVisibility(false);
      if (outcome === "accepted") {
        showToast("Aplikasi KampusKu berhasil dipasang.");
      }
    });
  });

  window.addEventListener("appinstalled", () => {
    state.deferredInstallPrompt = null;
    updateInstallButtonsVisibility(false);
    showToast("KampusKu siap digunakan dari layar utama.");
  });

  // Manual pill toggle simulation + real browser network sync
  document.getElementById("network-status")?.addEventListener("click", async () => {
    const currentlyOnline = isAppOnline();
    state.simulatedOffline = currentlyOnline;
    updateNetworkStatus(true);
    await loadAnnouncements();
    await refreshHome();
  });

  window.addEventListener("online", async () => {
    state.simulatedOffline = null;
    updateNetworkStatus(true);
    await loadAnnouncements();
    await refreshHome();
  });

  window.addEventListener("offline", async () => {
    state.simulatedOffline = null;
    updateNetworkStatus(true);
    await loadAnnouncements();
    await refreshHome();
  });
}

async function initApp() {
  updateNetworkStatus(false);

  const todayLabel = document.getElementById("today-label");
  if (todayLabel) {
    const now = new Date();
    todayLabel.textContent = formatIndonesianDate(now);
    todayLabel.setAttribute("datetime", now.toISOString().slice(0, 10));
  }

  await Promise.all([seedInitialSchedules(), seedInitialTasks()]);
  bindEvents();
  switchTab("home");
  await Promise.all([refreshSchedules(), loadAnnouncements(), loadContacts(), refreshTasks()]);
  await refreshHome();

  // Silent local notification once per session if permission is already granted
  if (
    "Notification" in window &&
    Notification.permission === "granted" &&
    !sessionStorage.getItem("sikampus_auto_notif_sent")
  ) {
    const { judul, pesan } = await buildAcademicReminder();
    await tampilkanNotifikasi(judul, pesan);
    sessionStorage.setItem("sikampus_auto_notif_sent", "1");
  }
}

document.addEventListener("DOMContentLoaded", initApp);
