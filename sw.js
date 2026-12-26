/* سرویس‌ورکر پایدار: این فایل را فقط در موارد خاص تغییر بده. نسخه‌ی برنامه با index.html عوض می‌شود. */
var C='tazebin-app-2',F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.match(u).then(function(hit){return (hit&&hit.ok)?hit:fetch(u,{cache:'reload'}).then(function(r){return r.ok?c.put(u,r):null}).catch(function(){return null})})}))}));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var q=e.request;
  if(q.method!=='GET'||q.cache==='no-store'||q.cache==='reload'||new URL(q.url).origin!==location.origin)return;
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(function(r){return r||fetch(q)}));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){if(list[i].url.indexOf(location.origin)===0)return list[i].focus()}
    return clients.openWindow('./index.html');
  }));
});
