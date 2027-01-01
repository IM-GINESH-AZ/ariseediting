const CACHE_NAME = "imgineshaz-v1";
const VIDEO_URL = "./background.mp4";

self.addEventListener("install", event => {
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
    const url = new URL(event.request.url);

    if (!url.pathname.endsWith("/background.mp4")) return;

    event.respondWith(handleVideo(event.request));
});

async function handleVideo(request) {
    const cache = await caches.open(CACHE_NAME);

    let cached = await cache.match(VIDEO_URL);

    if (!cached) {
        const response = await fetch(VIDEO_URL);

        if (!response.ok) return response;

        await cache.put(VIDEO_URL, response.clone());
        cached = response;
    }

    const range = request.headers.get("range");

    if (!range) return cached;

    const blob = await cached.blob();

    const match = range.match(/bytes=(\d+)-(\d*)/);

    if (!match) return cached;

    const start = Number(match[1]);
    const end = match[2]
        ? Math.min(Number(match[2]), blob.size - 1)
        : blob.size - 1;

    if (start >= blob.size || start > end) {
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
            "Content-Length": end - start + 1,
            "Content-Range": `bytes ${start}-${end}/${blob.size}`
        }
    });
}
