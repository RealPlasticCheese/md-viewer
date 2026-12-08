// Bump CACHE when any shell file changes to force an update.
const CACHE = "md-viewer-v3";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./marked.min.js",
  "./icon-192.png",
  "./icon-512.png",
];

self.addEventListener("install", event => {
  // cache: "reload" skips the HTTP cache, so an update never re-caches a stale shell file.
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      cache.addAll(SHELL.map(url => new Request(url, { cache: "reload" })))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Cache-first so the installed app launches offline, even from a file handler.
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(hit => hit || fetch(event.request))
  );
});
