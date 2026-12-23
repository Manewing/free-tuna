/* Guitar tuner
   Copyright (C) 2026 Florian Walbroel
   SPDX-License-Identifier: GPL-3.0-or-later */

/* Offline support: everything is stored on first visit and served from the
   device afterwards. When online, each file is refreshed in the background,
   so a new release shows up the next time the tuner is opened. */
const CACHE = 'guitar-tuner-v3';
const FILES = [
  './',
  'manifest.webmanifest',
  'fonts/gabarito-latin.woff2',
  'icons/logo.webp',
  'icons/favicon.png',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];
const at = f => new URL(f, self.location).href;
const KNOWN = new Set(FILES.map(at));

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(at(f), { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  // Other apps can share this origin (e.g. on github.io), so only remove our own old caches.
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('guitar-tuner-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  url.search = url.hash = '';                       // shared links may carry tracking parameters
  const key = url.href === at('index.html') ? at('./') : url.href;
  if (!KNOWN.has(key)) return;

  const fresh = fetch(key, { cache: 'no-cache' }).then(async res => {
    if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
