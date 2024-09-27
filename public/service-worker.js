// 清除现有缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          return caches.delete(cacheName); // 删除所有缓存
        })
      );
    })
  );
});

// 拦截所有 fetch 请求，禁用缓存
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request, { cache: 'no-store' }).catch(() => {
      return new Response('Failed to fetch'); // 网络请求失败时返回一个默认响应
    })
  );
});
