/**
 * DOM rendering helpers for KampusKu PWA.
 * Matches the visual design tokens of the mockups using semantic HTML5,
 * inline Lucide-style SVG icons, safe text escaping, and >=44x44px touch targets.
 */

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

const FULL_ID_DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});

export function formatFullIndonesianDate(dateStr) {
  if (!dateStr) return "";
  const parts = String(dateStr).split("-");
  if (parts.length !== 3) return dateStr;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(year, month, day);
  if (Number.isNaN(date.getTime())) return dateStr;
  return FULL_ID_DATE_FORMATTER.format(date);
}

const ICONS = {
  clock: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  mapPin: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  user: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  trash: `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  calendar: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  phone: `<svg class="w-4 h-4 text-emerald-online shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  check: `<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  bookmark: (filled) =>
    `<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`
};

const CATEGORY_BADGES = {
  Akademik: "bg-primary-container text-on-primary-container",
  Kemahasiswaan: "bg-secondary-container text-on-secondary-container",
  Beasiswa: "bg-status-deadline-container text-on-status-deadline-container",
  Keuangan: "bg-status-deadline-container text-on-status-deadline-container"
};

function isClassActiveNow(timeStart, timeEnd) {
  if (!timeStart || !timeEnd) return false;
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [sh, sm] = timeStart.split(":").map(Number);
  const [eh, em] = timeEnd.split(":").map(Number);
  return currentMinutes >= sh * 60 + sm && currentMinutes <= eh * 60 + em;
}

export function renderHomeSchedules(container, schedules) {
  if (!schedules.length) {
    container.innerHTML = `
      <article class="w-full rounded-lg border border-dashed border-outline bg-surface-container p-5 text-center text-on-surface-variant">
        <p class="text-sm font-semibold text-on-surface">Tidak ada jadwal kuliah hari ini</p>
        <p class="mt-1 text-xs">Buka tab Jadwal untuk melihat atau menambahkan jadwal perkuliahan.</p>
      </article>
    `;
    return;
  }

  container.innerHTML = schedules
    .map((item, idx) => {
      const activeNow = isClassActiveNow(item.timeStart, item.timeEnd);
      const isPrimaryCard = activeNow || idx === 0;
      const badgeHtml = activeNow
        ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-online-container text-on-status-online-container text-xs font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-online" aria-hidden="true"></span>
            <span>Sedang Berlangsung</span>
          </span>`
        : idx === 0
          ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-online-container text-on-status-online-container text-xs font-semibold">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-online" aria-hidden="true"></span>
              <span>Hari Ini</span>
            </span>`
          : `<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold">
              <span>Berikutnya</span>
            </span>`;

      return `
      <article class="w-[288px] shrink-0 snap-start bg-surface-container text-on-surface-container rounded-lg ${
        isPrimaryCard
          ? "border-2 border-primary shadow-[0_4px_14px_-2px_rgba(107,15,26,0.14)]"
          : "border border-outline-variant shadow-[0_2px_10px_-2px_rgba(43,10,15,0.08)]"
      } p-4 flex flex-col justify-between gap-3">
        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2">${badgeHtml}</div>
          <h3 class="text-sm font-bold text-on-surface leading-snug">${escapeHtml(item.courseName)}</h3>
        </div>
        <div class="flex flex-col gap-1.5 pt-2 border-t border-outline-variant text-xs">
          <div class="flex items-center gap-2 ${isPrimaryCard ? "text-primary" : "text-on-surface"} font-mono font-medium tabular-nums">
            <span class="${isPrimaryCard ? "text-primary" : "text-secondary"}">${ICONS.clock}</span>
            <span>${escapeHtml(item.timeStart)} - ${escapeHtml(item.timeEnd)} WIB</span>
          </div>
          <div class="flex items-center gap-2 text-on-surface-variant">
            ${ICONS.mapPin}
            <span class="truncate">${escapeHtml(item.room)}</span>
          </div>
          <div class="flex items-center gap-2 text-on-surface-variant">
            ${ICONS.user}
            <span class="truncate">${escapeHtml(item.lecturer)}</span>
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

export function renderHomeAnnouncements(container, announcements, bookmarkedIds, onToggleBookmark) {
  if (!announcements.length) {
    container.innerHTML = `
      <article class="rounded-lg border border-dashed border-outline bg-surface-container p-5 text-center text-on-surface-variant">
        <p class="text-sm font-medium text-on-surface">Belum ada pengumuman terbaru.</p>
      </article>
    `;
    return;
  }

  container.innerHTML = announcements
    .slice(0, 2)
    .map((item) => {
      const isSaved = bookmarkedIds.has(item.id);
      const badgeClass = CATEGORY_BADGES[item.category] || "bg-surface-container-low text-on-surface-variant";
      return `
      <article class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(43,10,15,0.08)] flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeClass}">
            ${escapeHtml(item.category)}
          </span>
          <button
            type="button"
            data-home-bookmark-id="${escapeHtml(item.id)}"
            aria-label="${isSaved ? "Hapus simpanan" : "Simpan pengumuman"} ${escapeHtml(item.title)}"
            aria-pressed="${isSaved}"
            class="inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 -my-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              isSaved ? "text-primary" : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
            }"
          >
            ${ICONS.bookmark(isSaved)}
          </button>
        </div>
        <h3 class="text-sm font-semibold text-on-surface leading-snug">${escapeHtml(item.title)}</h3>
        <p class="text-xs text-on-surface-variant leading-relaxed">${escapeHtml(item.summary || item.content)}</p>
      </article>
    `;
    })
    .join("");

  container.querySelectorAll("[data-home-bookmark-id]").forEach((btn) => {
    btn.addEventListener("click", () => onToggleBookmark(btn.dataset.homeBookmarkId));
  });
}

export function renderHomeTasks(container, tasks, onToggle) {
  if (!tasks.length) {
    container.innerHTML = `
      <div class="p-5 text-center text-on-surface-variant">
        <p class="text-sm font-medium text-on-surface">Tidak ada tugas mendekati tenggat.</p>
        <p class="mt-1 text-xs">Tambahkan tugas baru di tab Tugas.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = tasks
    .slice(0, 3)
    .map((task) => {
      const done = Boolean(task.isCompleted);
      const formattedDue = formatFullIndonesianDate(task.dueDate);
      return `
      <div class="flex items-start gap-3 min-h-[56px] px-4 py-3 ${
        done ? "bg-surface-container-low" : "bg-surface-container"
      }">
        <button
          type="button"
          data-home-toggle-task="${task.id}"
          data-current-status="${task.isCompleted}"
          aria-label="Tandai tugas ${escapeHtml(task.title)} ${done ? "belum selesai" : "selesai"}"
          class="inline-flex min-h-[44px] min-w-[44px] -ml-2 -mt-1.5 shrink-0 items-center justify-center rounded-full"
        >
          <span class="w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
            done ? "border-primary bg-primary text-on-primary" : "border-outline bg-surface-container text-transparent hover:border-primary"
          }">
            ${ICONS.check}
          </span>
        </button>
        <div class="min-w-0 flex-1 flex flex-col gap-1.5 pt-0.5">
          <span class="text-sm leading-snug ${
            done ? "line-through text-on-surface-variant font-normal" : "text-on-surface font-semibold"
          }">
            ${escapeHtml(task.title)}
          </span>
          <span class="inline-flex items-center self-start px-2.5 py-0.5 rounded-full text-[11px] font-semibold tabular-nums ${
            done
              ? "bg-status-online-container text-on-status-online-container"
              : "bg-status-deadline-container text-on-status-deadline-container"
          }">
            ${done ? "Selesai" : escapeHtml(formattedDue)}
          </span>
        </div>
      </div>
    `;
    })
    .join("");

  container.querySelectorAll("[data-home-toggle-task]").forEach((btn) => {
    btn.addEventListener("click", () => {
      onToggle(Number(btn.dataset.homeToggleTask), Number(btn.dataset.currentStatus));
    });
  });
}

export function renderSchedules(container, schedules, onDelete) {
  if (!schedules.length) {
    container.innerHTML = `
      <div class="rounded-lg border border-dashed border-outline bg-surface-container p-6 text-center text-on-surface-variant">
        <p class="text-sm font-semibold text-on-surface">Belum ada jadwal pada hari ini.</p>
        <p class="mt-1 text-xs">Tambahkan jadwal baru melalui tombol Tambah Jadwal.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="relative flex flex-col gap-4">
      <div class="absolute left-3 -translate-x-1/2 top-6 bottom-6 w-0.5 bg-outline-variant" aria-hidden="true"></div>
      ${schedules
        .map((item, idx) => {
          const activeNow = isClassActiveNow(item.timeStart, item.timeEnd);
          const isHighlighted = activeNow || idx === 0;
          const sksPrefix = item.sks ? `${item.sks} SKS • ` : "";

          return `
        <div class="relative flex items-start gap-3">
          <div class="relative z-10 mt-5 w-6 h-6 rounded-full ${
            isHighlighted
              ? "bg-primary-container border-2 border-accent"
              : "bg-surface-container border-2 border-outline"
          } flex items-center justify-center shrink-0" aria-hidden="true">
            <span class="w-2 h-2 rounded-full ${isHighlighted ? "bg-primary" : "bg-outline"}"></span>
          </div>
          <article class="flex-1 min-w-0 bg-surface-container text-on-surface-container rounded-lg ${
            isHighlighted
              ? "border-2 border-primary shadow-[0_4px_14px_-2px_rgba(107,15,26,0.14)]"
              : "border border-outline-variant shadow-[0_2px_10px_-2px_rgba(43,10,15,0.08)]"
          } p-4 flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <span class="inline-flex items-center gap-1.5 ${isHighlighted ? "text-primary" : "text-on-surface-variant"} font-mono text-xs font-medium tabular-nums">
                <span class="${isHighlighted ? "text-primary" : "text-secondary"}">${ICONS.clock}</span>
                <span>${escapeHtml(item.timeStart)} - ${escapeHtml(item.timeEnd)}</span>
              </span>
              <div class="flex items-center gap-1 shrink-0">
                ${
                  activeNow
                    ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-status-online-container text-on-status-online-container text-xs font-semibold">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-online" aria-hidden="true"></span>
                        <span>Aktif</span>
                      </span>`
                    : `<span class="inline-flex items-center px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant text-xs font-semibold">
                        ${escapeHtml(item.day)}
                      </span>`
                }
                <button
                  type="button"
                  data-delete-schedule="${item.id}"
                  aria-label="Hapus jadwal ${escapeHtml(item.courseName)}"
                  class="inline-flex min-h-[44px] min-w-[44px] -mr-2 -my-2 items-center justify-center rounded-full text-outline hover:bg-error/10 hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                >
                  ${ICONS.trash}
                </button>
              </div>
            </div>
            <h3 class="text-base font-semibold text-on-surface leading-snug">${escapeHtml(item.courseName)}</h3>
            <div class="flex items-center gap-2 text-xs text-on-surface-variant">
              ${ICONS.mapPin}
              <span class="truncate">${escapeHtml(sksPrefix + item.room)} • ${escapeHtml(item.lecturer)}</span>
            </div>
          </article>
        </div>
      `;
        })
        .join("")}
    </div>
  `;

  container.querySelectorAll("[data-delete-schedule]").forEach((btn) => {
    btn.addEventListener("click", () => {
      onDelete(Number(btn.dataset.deleteSchedule));
    });
  });
}

export function renderAnnouncements(container, announcements, bookmarkedIds, onToggleBookmark) {
  if (!announcements.length) {
    container.innerHTML = `
      <div class="rounded-lg border border-dashed border-outline bg-surface-container p-6 text-center text-on-surface-variant">
        <p class="text-sm font-semibold text-on-surface">Tidak ada pengumuman yang sesuai.</p>
        <p class="mt-1 text-xs">Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = announcements
    .map((item) => {
      const isSaved = bookmarkedIds.has(item.id);
      const badgeClass = CATEGORY_BADGES[item.category] || "bg-surface-container-low text-on-surface-variant";

      return `
      <article class="rounded-lg border border-outline-variant bg-surface-container p-4 shadow-[0_2px_10px_-2px_rgba(43,10,15,0.08)] flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeClass}">
              ${escapeHtml(item.category)}
            </span>
            <time class="font-mono text-xs text-on-surface-variant tabular-nums" datetime="${escapeHtml(item.date)}">
              ${escapeHtml(formatFullIndonesianDate(item.date))}
            </time>
          </div>
          <button
            type="button"
            data-bookmark-id="${escapeHtml(item.id)}"
            aria-label="${isSaved ? "Hapus bookmark" : "Simpan pengumuman"}"
            aria-pressed="${isSaved}"
            class="inline-flex min-h-[44px] min-w-[44px] -mr-2 -my-2 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 ${
              isSaved ? "text-primary" : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
            }"
          >
            ${ICONS.bookmark(isSaved)}
          </button>
        </div>
        <h3 class="text-sm font-semibold text-on-surface leading-snug">${escapeHtml(item.title)}</h3>
        <p class="text-xs leading-relaxed text-on-surface-variant">${escapeHtml(item.summary || item.content)}</p>
      </article>
    `;
    })
    .join("");

  container.querySelectorAll("[data-bookmark-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      onToggleBookmark(btn.dataset.bookmarkId);
    });
  });
}

export function renderSavedAnnouncements(container, bookmarks, onToggleBookmark) {
  if (!bookmarks.length) {
    container.innerHTML = `
      <div class="rounded-lg border border-dashed border-outline bg-surface-container p-6 text-center text-on-surface-variant">
        <p class="text-sm font-semibold text-on-surface">Belum ada pengumuman tersimpan.</p>
        <p class="mt-1 text-xs">Ketuk ikon bookmark pada pengumuman di Info Kampus untuk membacanya secara luring.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = bookmarks
    .map((item) => {
      const badgeClass = CATEGORY_BADGES[item.category] || "bg-surface-container-low text-on-surface-variant";
      return `
      <article class="bg-surface-container text-on-surface-container rounded-lg border border-outline-variant p-4 shadow-[0_2px_10px_-2px_rgba(43,10,15,0.08)] flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeClass}">
            ${escapeHtml(item.category)}
          </span>
          <button
            type="button"
            data-saved-bookmark-id="${escapeHtml(item.id)}"
            aria-label="Hapus simpanan ${escapeHtml(item.title)}"
            aria-pressed="true"
            class="inline-flex min-h-[44px] min-w-[44px] -mr-2 -my-2 items-center justify-center rounded-full text-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            ${ICONS.bookmark(true)}
          </button>
        </div>
        <h3 class="text-sm font-semibold text-on-surface leading-snug">${escapeHtml(item.title)}</h3>
        <p class="text-xs text-on-surface-variant leading-relaxed">${escapeHtml(item.summary || item.content)}</p>
      </article>
    `;
    })
    .join("");

  container.querySelectorAll("[data-saved-bookmark-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      onToggleBookmark(btn.dataset.savedBookmarkId);
    });
  });
}

export function renderTasks(container, tasks, onToggle, onDelete) {
  if (!tasks.length) {
    container.innerHTML = `
      <div class="rounded-lg border border-dashed border-outline bg-surface-container p-6 text-center text-on-surface-variant">
        <p class="text-sm font-semibold text-on-surface">Belum ada catatan tugas kuliah.</p>
        <p class="mt-1 text-xs">Tambahkan tugas baru agar tenggat waktu tetap terpantau.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = tasks
    .map((task) => {
      const done = Boolean(task.isCompleted);
      let badgeClass = "bg-primary-container text-on-primary-container";
      let badgeLabel = task.courseName || "Tugas";

      if (done) {
        badgeClass = "bg-status-online-container text-on-status-online-container";
        badgeLabel = "Selesai";
      } else if (task.priority === "Tinggi") {
        badgeClass = "bg-error/10 text-error";
        badgeLabel = "Prioritas Tinggi";
      }

      return `
      <article class="flex items-start gap-2 rounded-lg border border-outline-variant p-3.5 ${
        done ? "bg-surface-container-low" : "bg-surface-container shadow-[0_2px_10px_-2px_rgba(43,10,15,0.08)]"
      }">
        <button
          type="button"
          data-toggle-task="${task.id}"
          data-current-status="${task.isCompleted}"
          aria-label="Tandai tugas ${escapeHtml(task.title)} ${done ? "belum selesai" : "selesai"}"
          class="inline-flex min-h-[44px] min-w-[44px] -ml-1.5 -mt-1.5 shrink-0 items-center justify-center rounded-full"
        >
          <span class="w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
            done ? "border-primary bg-primary text-on-primary" : "border-outline bg-surface-container text-transparent hover:border-primary"
          }">
            ${ICONS.check}
          </span>
        </button>

        <div class="min-w-0 flex-1 flex flex-col gap-2 pt-0.5">
          <h3 class="text-sm leading-snug ${done ? "line-through text-on-surface-variant font-normal" : "text-on-surface font-semibold"}">
            ${escapeHtml(task.title)}
          </h3>
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeClass}">
              ${escapeHtml(badgeLabel)}
            </span>
            ${
              done
                ? ""
                : `<span class="inline-flex items-center gap-1 text-xs text-on-surface-variant">
                    ${ICONS.calendar}
                    <span>${escapeHtml(formatFullIndonesianDate(task.dueDate))}</span>
                  </span>`
            }
          </div>
        </div>

        <button
          type="button"
          data-delete-task="${task.id}"
          aria-label="Hapus tugas ${escapeHtml(task.title)}"
          class="inline-flex min-h-[44px] min-w-[44px] -mr-1.5 -mt-1.5 shrink-0 items-center justify-center rounded-full text-outline hover:bg-error/10 hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
        >
          ${ICONS.trash}
        </button>
      </article>
    `;
    })
    .join("");

  container.querySelectorAll("[data-toggle-task]").forEach((btn) => {
    btn.addEventListener("click", () => {
      onToggle(Number(btn.dataset.toggleTask), Number(btn.dataset.currentStatus));
    });
  });

  container.querySelectorAll("[data-delete-task]").forEach((btn) => {
    btn.addEventListener("click", () => {
      onDelete(Number(btn.dataset.deleteTask));
    });
  });
}

export function renderContacts(container, contacts, onSelectContact) {
  if (!contacts.length) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = contacts
    .map(
      (contact) => `
      <article data-contact-row class="flex items-center justify-between gap-3 px-4 py-3.5">
        <div class="flex flex-col gap-0.5 min-w-0">
          <h3 class="text-sm font-semibold text-on-surface">${escapeHtml(contact.unit)}</h3>
          <p class="text-xs text-on-surface-variant">${escapeHtml(contact.description)}</p>
        </div>
        <button
          type="button"
          data-contact-id="${escapeHtml(contact.id)}"
          class="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md bg-status-online-container text-on-status-online-container hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors shrink-0"
        >
          ${ICONS.phone}
          <span class="text-xs font-semibold whitespace-nowrap">Hubungi</span>
        </button>
      </article>
    `
    )
    .join("");

  container.querySelectorAll("[data-contact-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = contacts.find((c) => c.id === btn.dataset.contactId);
      if (selected) onSelectContact(selected);
    });
  });
}

export function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2800);
}
