// 清除现有缓存
// self.addEventListener('activate', (event) => {
//   event.waitUntil(
//     caches.keys().then((cacheNames) => {
//       return Promise.all(
//         cacheNames.map((cacheName) => {
//           return caches.delete(cacheName); // 删除所有缓存
//         })
//       );
//     })
//   );
// });

// 拦截所有 fetch 请求，禁用缓存
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request, {
      cache: 'no-store', // 禁用缓存
      headers: {
        'Cache-Control': 'no-store', // 强制要求服务器验证资源是否更新
      },
    }).catch(() => {
      return new Response('Failed to fetch'); // 网络请求失败时返回一个默认响应
    })
  );
});


// // 清除现有缓存
// self.addEventListener('activate', (event) => {
//   event.waitUntil(
//     caches.keys().then((cacheNames) => {
//       return Promise.all(
//         cacheNames.map((cacheName) => {
//           return caches.delete(cacheName); // 删除所有缓存
//         })
//       );
//     })
//   );
// });

// // 拦截所有 fetch 请求，禁用缓存并设置响应头
// self.addEventListener('fetch', (event) => {
//   event.respondWith(
//     fetch(event.request, { cache: 'no-store' }) // 从网络获取资源并禁用缓存
//       .then((response) => {
//         // 创建一个新的响应，带有 Cache-Control 头
//         const modifiedResponse = new Response(response.body, {
//           status: response.status,
//           statusText: response.statusText,
//           headers: new Headers({
//             'Content-Type': response.headers.get('Content-Type'), // 保留原有的 Content-Type
//             'Cache-Control': 'no-cache, must-revalidate, max-age=0', // 添加 Cache-Control 头
//           }),
//         });
//         return modifiedResponse; // 返回带有新头的响应
//       })
//       .catch(() => {
//         // 网络请求失败时返回一个默认响应
//         return new Response('Failed to fetch', {
//           status: 503,
//           statusText: 'Service Unavailable',
//         });
//       })
//   );
// });


// 清除现有缓存
// self.addEventListener('activate', (event) => {
//   event.waitUntil(
//     caches.keys().then((cacheNames) => {
//       return Promise.all(
//         cacheNames.map((cacheName) => {
//           return caches.delete(cacheName); // 删除所有缓存
//         })
//       );
//     })
//   );
// });

// // 拦截所有 fetch 请求，禁用缓存并设置响应头
// self.addEventListener('fetch', (event) => {
//   event.respondWith(
//     fetch(event.request, {
//       cache: 'no-store', // 禁用缓存
//       headers: {
//         'Cache-Control': 'no-cache', // 在请求中添加 Cache-Control 请求头
//       },
//     })
//       .then((response) => {
//         // 创建一个新的响应，带有 Cache-Control 头
//         const modifiedResponse = new Response(response.body, {
//           status: response.status,
//           statusText: response.statusText,
//           headers: new Headers({
//             'Content-Type': response.headers.get('Content-Type'), // 保留原有的 Content-Type
//             'Cache-Control': 'no-cache, must-revalidate, max-age=0', // 添加 Cache-Control 头
//           }),
//         });
//         return modifiedResponse; // 返回带有新头的响应
//       })
//       .catch(() => {
//         // 网络请求失败时返回一个默认响应
//         return new Response('Failed to fetch', {
//           status: 503,
//           statusText: 'Service Unavailable',
//         });
//       })
//   );
// });


