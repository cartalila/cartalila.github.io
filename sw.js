/* =====================================================================
   LILA · CARTA — MODO SIN INTERNET
   ---------------------------------------------------------------------
   · La página y carta.js (precios, platos) SIEMPRE se piden primero a
     internet. Solo si no hay señal (o tarda demasiado) se muestra la
     última carta guardada en el celular.
   · Las fotos y las letras se muestran de lo guardado (al instante) y se
     actualizan por detrás.
   · Para apagarlo del todo: reemplazar este archivo por
       self.addEventListener('install', () => self.skipWaiting());
       self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
   ===================================================================== */
var PAGINA = 'lila-pagina-v1', MEDIA = 'lila-media-v1', ESPERA_MS = 4500, MAX_MEDIA = 220;

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(PAGINA).then(function (c) {
    return Promise.all(['./', 'carta.js'].map(function (u) {
      return fetch(u, { cache: 'no-store' }).then(function (r) { if (r.ok) return c.put(clave(new URL(u, self.location)), r); }).catch(function () {});
    }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('lila-') === 0 && k !== PAGINA && k !== MEDIA; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* La página guarda en un solo lugar sin importar ?v=… o ?plato=… */
function clave(url) {
  var p = url.pathname;
  if (/\/$/.test(p)) p += 'index.html';
  return url.origin + p;
}

function redPrimero(e, req, url) {
  var key = clave(url);
  var red = fetch(req).then(function (r) {
    if (r && r.ok && r.type === 'basic') { var copia = r.clone(); e.waitUntil(caches.open(PAGINA).then(function (c) { return c.put(key, copia); })); }
    return r;
  });
  e.waitUntil(red.catch(function () {}));
  return new Promise(function (resolve, reject) {
    var listo = false;
    var guardada = function () { return caches.open(PAGINA).then(function (c) { return c.match(key); }); };
    /* Si la red tarda mucho y hay una carta guardada, se muestra esa (la red igual la actualiza para la próxima) */
    var t = setTimeout(function () { guardada().then(function (g) { if (g && !listo) { listo = true; resolve(g); } }); }, ESPERA_MS);
    red.then(function (r) {
      if (listo) return;
      if (r && r.ok) { listo = true; clearTimeout(t); resolve(r); return; }
      return guardada().then(function (g) { if (!listo) { listo = true; clearTimeout(t); resolve(g || r); } });
    }).catch(function (err) {
      guardada().then(function (g) { if (listo) return; listo = true; clearTimeout(t); if (g) resolve(g); else reject(err); });
    });
  });
}

function guardadoPrimero(e, req) {
  return caches.open(MEDIA).then(function (c) {
    return c.match(req).then(function (g) {
      var red = fetch(req).then(function (r) {
        if (r && r.ok && r.type === 'basic') return c.put(req, r.clone()).then(function () { return r; });
        return r;
      });
      if (g) { e.waitUntil(red.catch(function () {})); return g; }
      return red;
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var p = url.pathname;
  if (req.mode === 'navigate' || /\/carta\.js$/.test(p) || /\.webmanifest$/.test(p)) { e.respondWith(redPrimero(e, req, url)); return; }
  if (/\/(img|fonts)\/|\.(png|jpe?g|webp|avif|woff2)$/.test(p)) { e.respondWith(guardadoPrimero(e, req)); return; }
});

/* La página avisa qué fotos ya cargó en la primera visita, para guardarlas sin volver a descargarlas */
self.addEventListener('message', function (e) {
  var lista = e.data && e.data.guardar;
  if (!Array.isArray(lista)) return;
  e.waitUntil(caches.open(MEDIA).then(function (c) {
    return Promise.all(lista.slice(0, MAX_MEDIA).map(function (u) {
      try { if (new URL(u).origin !== self.location.origin) return null; } catch (err) { return null; }
      return c.match(u).then(function (g) { if (g) return; return fetch(u).then(function (r) { if (r.ok) return c.put(u, r); }); }).catch(function () {});
    }));
  }));
});
