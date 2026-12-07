
const CACHE_NAME = "giat-flyer-maker-v14";

const OFFLINE_URL = "/";

self.addEventListener("install", (event) => {
  self.skipWaiting();

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.add(OFFLINE_URL).catch(() => {});
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name.startsWith("giat-flyer-maker-") && name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(OFFLINE_URL, copy);
            });
          }
          return response;
        })
        .catch(async () => {
          return (await caches.match(OFFLINE_URL)) ||
            new Response("Anda sedang offline. Hubungkan internet untuk membuka aplikasi terbaru.", {
              headers: { "Content-Type": "text/plain; charset=utf-8" }
            });
        })
    );
  }
});
