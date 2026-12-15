/**
 * Database configuration and IndexedDB CRUD operations using local Dexie.js.
 */
const DexieLib = globalThis.Dexie;

if (!DexieLib) {
  throw new Error("Dexie.js belum dimuat. Pastikan lib/dexie.min.js tersedia.");
}

export const db = new DexieLib("SiKampusDB");

db.version(1).stores({
  schedules: "++id, day, courseCode, courseName, timeStart, timeEnd, room, lecturer",
  tasks: "++id, title, courseName, dueDate, priority, isCompleted",
  bookmarks: "id, title, category, date"
});

const INITIAL_TASKS = [
  {
    title: "Uji Audit Google Lighthouse PWA",
    courseName: "PAPB",
    dueDate: "2026-12-12",
    priority: "Tinggi",
    isCompleted: 0
  },
  {
    title: "Kompresi Aset Ikon 192x192 & 512x512",
    courseName: "PAPB",
    dueDate: "2026-12-13",
    priority: "Sedang",
    isCompleted: 0
  },
  {
    title: "Susun Diagram Alur Pengguna SDLC",
    courseName: "MPSI",
    dueDate: "2026-12-10",
    priority: "Sedang",
    isCompleted: 1
  },
  {
    title: "Finalisasi Service Worker & Caching",
    courseName: "PAPB",
    dueDate: "2026-12-14",
    priority: "Sedang",
    isCompleted: 0
  }
];

/**
 * Seed initial schedules from local JSON if IndexedDB is empty.
 */
export async function seedInitialSchedules() {
  const count = await db.schedules.count();
  if (count > 0) return;

  try {
    const response = await fetch("./data/schedules.json");
    if (!response.ok) return;
    const initialData = await response.json();
    const cleaned = initialData.map(({ id: _id, ...rest }) => rest);
    await db.schedules.bulkAdd(cleaned);
  } catch (error) {
    console.warn("Gagal memuat data jadwal awal:", error);
  }
}

/**
 * Seed initial sample tasks once if tasks table is empty on first launch.
 */
export async function seedInitialTasks() {
  const alreadySeeded = localStorage.getItem("sikampus_tasks_seeded");
  if (alreadySeeded) return;
  const count = await db.tasks.count();
  if (count === 0) {
    await db.tasks.bulkAdd(INITIAL_TASKS);
  }
  localStorage.setItem("sikampus_tasks_seeded", "1");
}

const DAY_ORDER = {
  Senin: 1,
  Selasa: 2,
  Rabu: 3,
  Kamis: 4,
  Jumat: 5,
  Sabtu: 6,
  Minggu: 7
};

export async function getAllSchedules() {
  const all = await db.schedules.toArray();
  return all.sort((a, b) => {
    const dayDiff = (DAY_ORDER[a.day] || 99) - (DAY_ORDER[b.day] || 99);
    if (dayDiff !== 0) return dayDiff;
    return (a.timeStart || "").localeCompare(b.timeStart || "");
  });
}

export async function getSchedulesByDay(day) {
  if (!day || day === "Semua") {
    return getAllSchedules();
  }
  return db.schedules.where("day").equals(day).sortBy("timeStart");
}

export async function addSchedule(schedule) {
  return db.schedules.add(schedule);
}

export async function deleteSchedule(id) {
  return db.schedules.delete(id);
}

export async function getAllTasks() {
  return db.tasks.orderBy("dueDate").toArray();
}

export async function addTask(task) {
  return db.tasks.add({
    ...task,
    isCompleted: 0
  });
}

export async function toggleTaskStatus(id, currentStatus) {
  const nextStatus = currentStatus ? 0 : 1;
  return db.tasks.update(id, { isCompleted: nextStatus });
}

export async function deleteTask(id) {
  return db.tasks.delete(id);
}

export async function getAllBookmarks() {
  return db.bookmarks.toArray();
}

export async function toggleBookmark(announcement) {
  const existing = await db.bookmarks.get(announcement.id);
  if (existing) {
    await db.bookmarks.delete(announcement.id);
    return false;
  }
  await db.bookmarks.put(announcement);
  return true;
}
