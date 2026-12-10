var CACHE = 'biblioteca-v1';
var FILE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILE); }));
  self.skipWaiting();
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(n){ return n !== CACHE; }).map(function(n){ return caches.delete(n); }));
  }));
  self.clients.claim();
});
// Solo i file dell'app vengono messi in cache; le chiamate a Google passano sempre dalla rete.
self.addEventListener('fetch', function(e){
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function(r){
    var copia = r.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copia); }); return r;
  }).catch(function(){ return caches.match(e.request); }));
});
