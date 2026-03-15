self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return

  event.respondWith(
    caches.open('zarabeauty-v1').then(async (cache) => {
      try {
        const networkResponse = await fetch(event.request)
        cache.put(event.request, networkResponse.clone())
        return networkResponse
      } catch {
        const cached = await cache.match(event.request)
        return cached || Response.error()
      }
    }),
  )
})
