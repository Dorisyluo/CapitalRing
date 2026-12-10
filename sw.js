// 资本环 / Capital Ring — offline support for the home-screen app.
// Game pages: try the network first so updates arrive, fall back to the saved copy when offline.
// Fonts and the online-play library: use the saved copy first.
const CACHE = "capital-ring-v1";
const CORE = ["./", "index.html", "zh.html", "manifest.json", "manifest-zh.json",
  "apple-touch-icon.png", "apple-touch-icon-en.png", "icon-192.png", "icon-192-en.png", "icon-512.png", "icon-512-en.png"];
const SHARED = ["fonts.googleapis.com", "fonts.gstatic.com", "cdn.jsdelivr.net"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const save = (req, res) => { if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(new Promise(resolve => {
      let done = false;
      const finish = r => { if (!done && r) { done = true; resolve(r); } };
      const cached = () => caches.match(req, { ignoreSearch: true });
      // a slow network should not keep the game from opening
      const slow = setTimeout(() => cached().then(finish), 3500);
      fetch(req).then(res => { clearTimeout(slow); finish(save(req, res)); })
        .catch(() => { clearTimeout(slow); cached().then(r => r ? finish(r) : (done = true, resolve(Response.error()))); });
    }));
    return;
  }
  if (SHARED.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => save(req, res))));
  }
});
