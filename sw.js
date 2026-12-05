// Minimal service worker: ilova sifatida o'rnatish uchun. Kesh yo'q — har doim yangi versiya.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
