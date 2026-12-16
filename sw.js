---
layout: none
---
{%- assign build = site.time | date: "%s" -%}
// GitHub Pages generates a matching revision for this worker and index.html.
const prefix = 'krans-cookbook:' + self.registration.scope + ':';
const cacheName = prefix + '{{ build }}';
const home = self.registration.scope;
const assets = [
  './', 'manifest.webmanifest?v={{ build }}', 'apple-touch-icon.png', 'img/pot.svg',
  'style.css?v={{ build }}', 'recipeData.js?v={{ build }}', 'portions.js?v={{ build }}',
  'cooking.js?v={{ build }}', 'script.js?v={{ build }}', 'app.js?v={{ build }}',
  // Include future recipes and icons without maintaining a second list.
  {% for file in site.static_files -%}
    {% if file.path contains '/img/dishes/' or file.path contains '/img/icons/' -%}
      {{ file.path | remove_first: '/' | jsonify }},
    {% endif -%}
  {% endfor -%}
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // Only replace a working offline copy after the whole new build downloads.
    await cache.addAll(assets.map(path => new Request(new URL(path, home), {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || !request.url.startsWith(home)) return;
  const url = new URL(request.url);
  const page = url.pathname === new URL(home).pathname || url.pathname === new URL('index.html', home).pathname;
  event.respondWith((async () => {
    const hit = await caches.match(page ? home : request, {cacheName});
    return hit || fetch(request);
  })());
});
