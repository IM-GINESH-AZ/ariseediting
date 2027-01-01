const CACHE_NAME = "imgineshaz-video-v2";
const VIDEO_URL = new URL("./background.mp4", self.location).href;

self.addEventListener("install", event => {
self.skipWaiting();
});

self.addEventListener("activate", event => {
event.waitUntil(
Promise.all([
caches.keys().then(keys =>
Promise.all(
keys
.filter(key => key.startsWith("imgineshaz-video-") && key !== CACHE_NAME)
.map(key => caches.delete(key))
)
),
self.clients.claim()
])
);
});

self.addEventListener("fetch", event => {
const url = new URL(event.request.url);

if (url.href !== VIDEO_URL) return;

event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    let response = await cache.match(VIDEO_URL);

    if (!response) {
        response = await fetch(VIDEO_URL);

        if (!response.ok) return response;

        await cache.put(VIDEO_URL, response.clone());
    }

    const blob = await response.blob();
    const range = event.request.headers.get("Range");

    if (!range) return new Response(blob, {
        headers: {
            "Content-Type": "video/mp4",
            "Accept-Ranges": "bytes"
        }
    });

    const match = range.match(/bytes=(\d+)-(\d*)/);

    if (!match) return new Response(blob);

    const start = Number(match[1]);
    const end = match[2]
        ? Math.min(Number(match[2]), blob.size - 1)
        : blob.size - 1;

    if (start >= blob.size) {
        return new Response(null, {
            status: 416,
            headers: {
                "Content-Range": `bytes */${blob.size}`
            }
        });
    }

    return new Response(blob.slice(start, end + 1), {
        status: 206,
        headers: {
            "Content-Type": "video/mp4",
            "Accept-Ranges": "bytes",
            "Content-Length": String(end - start + 1),
            "Content-Range": `bytes ${start}-${end}/${blob.size}`
        }
    });
})());

});
