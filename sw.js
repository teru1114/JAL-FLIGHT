const CACHE = "jal-flight-log-v100";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon-180.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
// ネットワーク優先・失敗時キャッシュ（更新は自動反映、オフラインでも起動）
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      // 正常な応答だけを保存し、エラー時は保存済みのものを使う
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }
      return caches.match(e.request, { ignoreSearch: true }).then(hit => hit || res);
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
