// Keeps what has been opened, so the installed app still works without a connection.
// Change VERSION to throw away everything saved by an earlier copy.
const VERSION = "v1";
const SHELL = `nainava-shell-${VERSION}`;
const PAGES = `nainava-pages-${VERSION}`;
const ASSETS = `nainava-assets-${VERSION}`;
const IMAGES = `nainava-images-${VERSION}`;
const LIMITS = { [PAGES]: 80, [ASSETS]: 200, [IMAGES]: 150 };

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((cache) => cache.addAll(["/offline.html", "/icons/icon-192.png"]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  const keep = [SHELL, PAGES, ASSETS, IMAGES];
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((n) => n.startsWith("nainava-") && !keep.includes(n)).map((n) => caches.delete(n)))
      )
      .then(() => self.clients.claim())
  );
});

async function save(name, request, response) {
  if (!response.ok || response.status === 206) return;
  const cache = await caches.open(name);
  await cache.put(request, response);
  const keys = await cache.keys();
  // Oldest first
  await Promise.all(keys.slice(0, Math.max(0, keys.length - LIMITS[name])).map((k) => cache.delete(k)));
}

// Fresh from the network when there is one, the saved copy when there is not
async function networkFirst(event, name) {
  const { request } = event;
  try {
    const response = await fetch(request);
    event.waitUntil(save(name, request, response.clone()).catch(() => {}));
    return response;
  } catch (error) {
    const saved = await caches.match(request);
    if (saved) return saved;
    if (request.mode === "navigate") return caches.match("/offline.html");
    throw error;
  }
}

// For files whose address changes whenever they change
async function cacheFirst(event, name) {
  const saved = await caches.match(event.request);
  if (saved) return saved;
  const response = await fetch(event.request);
  event.waitUntil(save(name, event.request, response.clone()).catch(() => {}));
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || request.headers.has("range")) return;

  if (request.mode === "navigate") event.respondWith(networkFirst(event, PAGES));
  else if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/fonts/"))
    event.respondWith(cacheFirst(event, ASSETS));
  else if (request.destination === "image") event.respondWith(networkFirst(event, IMAGES));
});
