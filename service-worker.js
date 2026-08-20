const CACHE_NAME = "blood-donor-cache-v1";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/register.html",
  "/search.html",
  "/emergency.html",
  "/about.html",
  "/css/style.css",
  "/js/register.js",
  "/js/search.js",
  "/js/emergency.js",
  "/images/logo.png",
  "/manifest.json"
];

// Install Service Worker
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

// Fetch files from cache first
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});