// Service worker mínimo para habilitar instalação na tela inicial sem interferir no streaming de áudio.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
