/**
 * Service Worker JADIVA PWA (STIKOM Poltek Cirebon).
 * Siklus hidup: install -> activate -> fetch -> notificationclick.
 */

const CACHE_NAME = "jadiva-v1";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./css/output.css",
  "./js/app.js",
  "./js/db.js",
  "./js/ui.js",
  "./lib/dexie.min.js",
  "./manifest.json",
  "./assets/icons/logo.jpeg"
];

/**
 * Strategi Network-First dengan fallback ke cache untuk data dinamis (/data/).
 */
async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      await cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    throw error;
  }
}

/**
 * Strategi Cache-First dengan fallback ke network untuk aset statis App Shell.
 */
async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      await cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    if (request.mode === "navigate") {
      const fallbackShell = await cache.match("./index.html");
      if (fallbackShell) {
        return fallbackShell;
      }
    }
    throw error;
  }
}

/**
 * 1. Event install: Precache seluruh aset statis penting.
 */
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

/**
 * 2. Event activate: Hapus cache versi lama selain CACHE_NAME.
 */
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((oldName) => caches.delete(oldName))
        )
      )
      .then(() => self.clients.claim())
  );
});

/**
 * 3. Event fetch: Network-First untuk folder data/, Cache-First untuk aset statis.
 */
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (requestUrl.pathname.includes("/data/")) {
    event.respondWith(networkFirst(event.request));
    return;
  }

  event.respondWith(cacheFirst(event.request));
});

/**
 * 4. Event notificationclick: Tutup notifikasi dan buka/fokuskan index.html.
 */
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const targetUrl = new URL("./index.html", self.registration.scope).href;

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        const sameScope =
          client.url === targetUrl ||
          client.url === self.registration.scope ||
          client.url.startsWith(self.registration.scope);
        if (sameScope && "focus" in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
