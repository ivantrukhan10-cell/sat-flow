const key = "flow-2026-v2";
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(key)
      .then((c) =>
        c.addAll([
          "/",
          "/logo.svg",
          "/peak.jpg",
          "/me.webp",
          "/hand.svg",
          "/192.png",
          "/512.png",
          "/manifest.webmanifest",
        ]),
      )
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("message", (e) =>
  e.waitUntil(
    caches
      .open(key)
      .then((c) => Promise.allSettled(e.data.map((u) => c.add(u)))),
  ),
);
self.addEventListener("fetch", (e) => {
  const r = e.request,
    u = new URL(r.url);
  if (
    r.method !== "GET" ||
    u.origin !== location.origin ||
    u.pathname.startsWith("/api") ||
    r.headers.has("rsc")
  )
    return;
  e.respondWith(
    (async () => {
      const c = await caches.open(key),
        old = await c.match(r);
      if (old && u.pathname.startsWith("/_next/static")) return old;
      try {
        const res = await fetch(r);
        if (res.ok) await c.put(r, res.clone());
        return res;
      } catch {
        return (
          old ||
          (await c.match(r.mode === "navigate" ? "/" : r)) ||
          Response.error()
        );
      }
    })(),
  );
});
