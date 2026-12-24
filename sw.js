/* Pedido e Entrega de Publicações — instalável. Nunca guarda nem
   intercepta as chamadas ao Supabase (login e dados). */
var CACHE="publicacoes-app-v3";
var CORE=["./","./index.html","./assets/pdf-lib.min.js",
 "./assets/pwa/icone-192.png","./assets/pwa/icone-512.png"];
self.addEventListener("install",function(e){e.waitUntil(
 caches.open(CACHE).then(function(c){return c.addAll(CORE)})
 .then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(
 caches.keys().then(function(ks){return Promise.all(ks.map(function(k){
  if(k!==CACHE)return caches.delete(k)}))})
 .then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var url=new URL(e.request.url);
 if(url.origin!==location.origin)return;
 if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(function(res){
  if(res&&res.ok){var copia=res.clone();
  caches.open(CACHE).then(function(c){c.put(e.request,copia)})}return res;
 }).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
