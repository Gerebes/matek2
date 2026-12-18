/* Service worker: az első betöltés után minden fájlt a telefon tárol, internet nélkül is fut.
   Ha új fájlt adsz az alkalmazáshoz, vagy a FILES listát módosítod, növeld a CACHE verziószámát. */
var CACHE = "matek2-v2.7";
var FILES = [
  "./",
  "index.html",
  "content.js",
  "app.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png"
];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CACHE)
      .then(function(c){ return c.addAll(FILES.map(function(u){ return new Request(u, {cache: "reload"}); })); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys()
      .then(function(keys){
        return Promise.all(keys.filter(function(k){ return k !== CACHE; })
          .map(function(k){ return caches.delete(k); }));
      })
      .then(function(){ return self.clients.claim(); })
  );
});

/* Gyorsítótár először, közben háttérben frissít, ha van internet (a frissítés a következő megnyitásnál látszik). */
self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(function(cached){
      var net = fetch(e.request).then(function(r){
        if (r && r.ok){
          var copy = r.clone();
          caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
        }
        return r;
      }).catch(function(){ return cached; });
      return cached || net;
    })
  );
});
