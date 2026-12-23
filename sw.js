// Barômetro do Pescador — service worker com atualização automática
// A cada abertura a página é buscada na rede primeiro: se tiver versão
// nova, ela já entra sozinha. O cache é só reserva pra abrir sem internet.
// Os dados de pressão/maré vêm sempre da rede (Open-Meteo), nunca do cache.
var CACHE = "barometro-do-pescador-v14";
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

// A página pede pra assumir na hora quando detecta versão nova instalada.
self.addEventListener("message", function (e) {
  if (e.data && e.data.tipo === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  // APIs de clima/maré/geocoding e pontos de pesca: sempre rede, sem cache
  if (url.hostname.indexOf("open-meteo.com") !== -1) return;
  if (url.hostname.indexOf("supabase.co") !== -1) return;
  // página e arquivos: rede primeiro (atualiza sozinho a cada abertura),
  // guardando a cópia nova no cache; sem internet, abre a cópia guardada
  e.respondWith(
    // no-store: nem o cache HTTP do navegador segura a versão velha
    fetch(e.request, { cache: "no-store" }).then(function (resposta) {
      var copia = resposta.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
      return resposta;
    }).catch(function () {
      return caches.match(e.request);
    })
  );
});
