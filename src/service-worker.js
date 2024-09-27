// service-worker.js

self.addEventListener('install', (event) => {
  // 跳过等待阶段，立即激活 Service Worker
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // 清除所有缓存
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          return caches.delete(cacheName);
        })
      );
    })
  );

  // 声明对现有客户端的控制
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // 直接从网络获取资源，不使用缓存
  event.respondWith(fetch(event.request));
});