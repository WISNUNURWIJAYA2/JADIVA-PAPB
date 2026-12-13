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
  showToast
} from "./ui.js";

const state = {
  activeTab: "home",
  activeDay: "Semua",
  activeCategory: "Semua",
  activeTugasTab: "daftar",
  taskFilter: "all", // 'all' | 'pending' | 'done'
  searchQuery: "",
  announcements: [],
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

function refreshCampusInfoUI() {
  const annContainer = document.getElementById("announcement-list");
  const secPengumuman = document.getElementById("section-pengumuman");
  const secKontak = document.getElementById("section-kontak");
  const contactCount = document.getElementById("contact-count");
  const query = state.searchQuery.trim().toLowerCase();

  // Filter announcements
  if (annContainer && secPengumuman) {
    if (state.activeCategory === "Kontak") {
      secPengumuman.classList.add("hidden");
    } else {
      secPengumuman.classList.remove("hidden");
      const filtered = state.announcements.filter((item) => {
        const matchCategory = state.activeCategory === "Semua" || item.category === state.activeCategory;
        const matchQuery =
          !query ||
          item.title.toLowerCase().includes(query) ||
          (item.summary && item.summary.toLowerCase().includes(query)) ||
          item.content.toLowerCase().includes(query) ||
          (item.author && item.author.toLowerCase().includes(query));
        return matchCategory && matchQuery;
      });
      renderAnnouncements(annContainer, filtered, state.bookmarkedIds, handleToggleBookmark);
    }
  }

  // Filter contact directory rows
  if (secKontak) {
    const rows = document.querySelectorAll("[data-contact-row]");
    const showContactsSection = state.activeCategory === "Semua" || state.activeCategory === "Kontak";
    let visibleCount = 0;

    rows.forEach((row) => {
      const matchQuery = !query || row.textContent.toLowerCase().includes(query);
      const visible = showContactsSection && matchQuery;
      row.classList.toggle("hidden", !visible);
      if (visible) visibleCount++;
    });

    secKontak.classList.toggle("hidden", visibleCount === 0);
    if (contactCount) {
      contactCount.textContent = `${visibleCount} Layanan`;
    }
  }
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

  // Task Modal & Filter
  const taskModal = document.getElementById("task-modal");
  const taskForm = document.getElementById("task-form");
  document.getElementById("open-task-modal")?.addEventListener("click", () => {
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

  // Contact Detail Modal
  const contactModal = document.getElementById("contact-modal");
  document.querySelectorAll("[data-contact-unit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const unit = btn.dataset.contactUnit;
      const desc = btn.dataset.contactDesc;
      const phone = btn.dataset.contactPhone;
      const phoneDisplay = btn.dataset.contactPhoneDisplay;
      const email = btn.dataset.contactEmail;
      state.activeContact = { unit, desc, phone, phoneDisplay, email };

      document.getElementById("modal-contact-title").textContent = unit;
      document.getElementById("modal-contact-desc").textContent = desc;
      document.getElementById("modal-contact-email").textContent = email;
      document.getElementById("modal-contact-phone-display").textContent = phoneDisplay;
      document.getElementById("modal-contact-tel").setAttribute("href", `tel:${phone}`);
      const waDigits = phone.replace(/\D/g, "");
      document.getElementById("modal-contact-wa").setAttribute("href", `https://wa.me/${waDigits}`);

      contactModal?.classList.remove("hidden");
    });
  });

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
  await Promise.all([refreshSchedules(), loadAnnouncements(), refreshTasks()]);
  await refreshHome();
}

document.addEventListener("DOMContentLoaded", initApp);
