// キャッシュ名（ファイルを更新したら数字を上げる）
const V='puyo-v2',FILES=['./','./index.html','./haipuyo-data.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
// インストール時に必要なファイルを保存
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting();});
// 古いキャッシュを削除
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
// ネット優先、失敗（オフライン）時はキャッシュから返す
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
