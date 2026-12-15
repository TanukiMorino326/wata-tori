"use strict";
const scope = new URL(self.registration.scope);
const cachePrefix = "wata-tori:" + scope.pathname + ":";
const cacheName = cachePrefix + "v1.1.1";
const paths = ["./index.html", "./manifest.webmanifest", "./install.js",
  "./icons/character.webp", "./icons/icon-180.png", "./icons/icon-192.png",
  "./icons/icon-512.png", "./icons/maskable-512.png", "./fonts/zen-maru-gothic-500.woff",
  "./fonts/zen-maru-gothic-700.woff", "./fonts/quicksand-variable.ttf"];
const assets = new Set(paths.map(path => new URL(path, scope).href));
self.addEventListener("install", event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  await cache.addAll([...assets].map(url => new Request(url, {cache:"reload"})));
  await self.skipWaiting();
})()));
self.addEventListener("activate", event => event.waitUntil((async () => {
  await Promise.all((await caches.keys()).filter(key => key.startsWith(cachePrefix) && key !== cacheName)
    .map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener("fetch", event => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (req.mode === "navigate" && [scope.pathname, new URL("./index.html",scope).pathname].includes(url.pathname)) {
    event.respondWith(fetch(req).catch(() => caches.match(new URL("./index.html", scope).href)));
  } else if (assets.has(url.href)) {
    event.respondWith(caches.match(req).then(cached => cached || fetch(req)));
  }
});
