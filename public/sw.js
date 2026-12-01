/**
 * Service worker — network-first for HTML, cache-first for immutable assets.
 *
 * The previous version was cache-first for *everything*, including navigations.
 * That meant a returning visitor was always served the cached index.html, which
 * points at content-hashed JS/CSS filenames. After a deploy those files are
 * gone, so the page rendered blank until a hard refresh bypassed the worker.
 *
 * Rules here:
 *   /api/*        network only (never cache dynamic responses)
 *   navigations   network first, fall back to cache, then /offline.html
 *   /assets/*     cache first — filenames are content-hashed, so immutable
 *   everything else  network, and cache successful GETs
 *
 * Bump CACHE_VERSION on each release that changes shell behaviour.
 */
const CACHE_VERSION = 'v2'
const CACHE_NAME = `johnmark-portfolio-${CACHE_VERSION}`

// Deliberately NOT caching '/' — the HTML must always be revalidated.
const APP_SHELL = ['/offline.html', '/manifest.webmanifest', '/favicon.png', '/og-image.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .catch(() => undefined)
  )
  // Activate the new worker as soon as it is ready
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  )
})

function isApiRequest(url) {
  return url.pathname.startsWith('/api/')
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME)
  try {
    const response = await fetch(request)
    // Only cache real HTML responses, not redirects or errors
    if (response.ok && response.headers.get('Content-Type')?.includes('text/html')) {
      cache.put(request, response.clone())
    }
    return response
  } catch (err) {
    const cached = await cache.match(request)
    if (cached) return cached
    // Last resort for a navigation: the offline page, if we have one
    const offline = await cache.match('/offline.html')
    if (offline) return offline
    throw err
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME)
  const cached = await cache.match(request)
  if (cached) return cached

  const response = await fetch(request)
  if (response.ok) cache.put(request, response.clone())
  return response
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Dynamic data must never be served from cache
  if (isApiRequest(url)) return

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request))
    return
  }

  // Content-hashed build output — safe to serve from cache indefinitely
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirst(request))
    return
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
        }
        return response
      })
      .catch(() => caches.match(request).then((cached) => cached || Response.error()))
  )
})