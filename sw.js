// Barômetro do Pescador — service worker com atualização automática
// A cada abertura a página é buscada na rede primeiro: se tiver versão
// nova, ela já entra sozinha. O cache é só reserva pra abrir sem internet.
// Os dados de pressão/maré vêm sempre da rede (Open-Meteo), nunca do cache.
var CACHE = "barometro-do-pescador-v3";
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
  // API de clima/maré/geocoding: sempre rede, sem cache
  if (url.hostname.indexOf("open-meteo.com") !== -1) return;
  // página e arquivos: rede primeiro (atualiza sozinho a cada abertura),
  // guardando a cópia nova no cache; sem internet, abre a cópia guardada
  e.respondWith(
    fetch(e.request).then(function (resposta) {
      var copia = resposta.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
      return resposta;
    }).catch(function () {
      return caches.match(e.request);
    })
  );
});
