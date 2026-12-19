// Barômetro do Dom — service worker simples
// Guarda a página pra abrir rápido/instalar; os dados da pressão
// vêm sempre da rede (Open-Meteo), nunca do cache.
var CACHE = "barometro-do-dom-v1";
var ARQUIVOS = ["./", "./index.html", "./manifest.json", "./icon.svg"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ARQUIVOS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (chaves) {
      return Promise.all(chaves.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  // API de clima/geocoding: sempre rede, sem cache
  if (url.hostname.indexOf("open-meteo.com") !== -1) return;
  // página e arquivos: cache primeiro, rede de reserva
  e.respondWith(
    caches.match(e.request).then(function (resposta) {
      return resposta || fetch(e.request);
    })
  );
});
