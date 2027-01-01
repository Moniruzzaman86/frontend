// Lets the installed shop open without a connection.
// Only this site's own GET requests are handled: sign-in, orders and every other API call go straight to the network.
const CACHE = 'gadgethut-1'
const MAX_FILES = 300
const FILES = [] // filled in by vite.config.js when the site is built

const keep = async (request, response) => {
    if (!response.ok) return
    const cache = await caches.open(CACHE)
    await cache.put(request, response)
    const keys = await cache.keys()
    // oldest first, but never the page itself
    const old = keys.slice(0, Math.max(0, keys.length - MAX_FILES)).filter((key) => new URL(key.url).pathname !== '/')
    await Promise.all(old.map((key) => cache.delete(key)))
}

self.addEventListener('install', (event) => {
    self.skipWaiting()
    event.waitUntil(
        (async () => {
            const cache = await caches.open(CACHE)
            const page = await fetch('/', { cache: 'no-cache' })
            if (!page.ok) throw new Error(`The home page answered ${page.status}`)
            await cache.put('/', page)
            await cache.addAll([...FILES, '/demo/api.json', '/images/gadgethut-logo.webp'])
        })()
    )
})

self.addEventListener('activate', (event) => {
    event.waitUntil(
        (async () => {
            for (const name of await caches.keys()) if (name !== CACHE) await caches.delete(name)
            await self.clients.claim()
        })()
    )
})

self.addEventListener('fetch', (event) => {
    const { request } = event
    const url = new URL(request.url)
    if (request.method !== 'GET' || url.origin !== self.location.origin || request.headers.has('range')) return

    // Pages: always the newest version, the saved one only when offline
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request).then(
                (response) => {
                    if (response.headers.get('content-type')?.includes('text/html')) event.waitUntil(keep('/', response.clone()))
                    return response
                },
                async () => (await caches.match('/')) || Response.error()
            )
        )
        return
    }

    // Built files have a new name whenever they change, so the saved one is always right
    if (url.pathname.startsWith('/assets/')) {
        event.respondWith(
            caches.match(request).then(
                (saved) =>
                    saved ||
                    fetch(request).then((response) => {
                        event.waitUntil(keep(request, response.clone()))
                        return response
                    })
            )
        )
        return
    }

    // Pictures and the saved catalogue: newest first, saved copy when offline
    if (/^\/(images|svg|demo)\//.test(url.pathname)) {
        event.respondWith(
            fetch(request).then(
                (response) => {
                    event.waitUntil(keep(request, response.clone()))
                    return response
                },
                async () => (await caches.match(request)) || Response.error()
            )
        )
    }
})
