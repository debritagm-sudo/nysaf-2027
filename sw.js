/* Service worker: saves the app on the phone so it works with no signal.
   Bump VERSION whenever any app file changes so phones pick up the update. */
const VERSION = "nysaf27-v0.3.0";
const SHELL = [
  "./",
  "index.html",
  "css/app.css",
  "js/data.js",
  "js/speakers.js",
  "js/map.js",
  "js/app.js",
  "manifest.webmanifest",
  "contact.vcf",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/icon-180.png",
  "img/santoros-logo-s.png",
  "img/santoros-logo-trees.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // weather etc. go straight to network

  // App files: try the network first (so updates show up right away), but fall
  // back to the saved copy if offline or if the network takes over 3 seconds
  // (busy hotel Wi-Fi).
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const network = fetch(e.request).then((res) => {
        if (res && res.ok) cache.put(e.request, res.clone());
        return res;
      });
      if (!cached) return network.catch(() => cache.match("index.html"));
      const timeout = new Promise((resolve) => setTimeout(() => resolve(cached), 3000));
      return Promise.race([network.catch(() => cached), timeout]);
    })
  );
});
