/* Critical Elements: Tavern & Tyrants — offline start for the installed app (v26.12.14.1)
 * Upload this file next to index.html; the page registers it by itself when it finds it.
 *  - on install it keeps a copy of the game page, of the style script the page needs and of the
 *    web fonts (the style sheet and the font files it names)
 *  - the game page: the network copy while the network answers within a few seconds (so a new
 *    version shows up at once); the saved copy when the network is slow, down or offline
 *  - the other files (style script, fonts): saved copy first
 * The player's save lives in the browser's local storage and is not touched by this file.
 */
const VERSION = "v26.12.14.4";
const PRECACHE = "ce-page-" + VERSION;
const RUNTIME = "ce-assets-" + VERSION;
const SCOPE = self.registration.scope;               // the folder the game is served from
const TAILWIND = "https://cdn.tailwindcss.com/";     // the style script of the page
const FONTS_CSS = "https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap";                       // the web fonts' style sheet, as the page asks for it
const NET_WAIT_S = 6;                               // how long the game page waits for a slow network
const SHELL = [SCOPE, SCOPE + "index.html", SCOPE + "grove-map.webp", TAILWIND];
const CDN = ["https://fonts.googleapis.com/", "https://fonts.gstatic.com/", TAILWIND];

// an opaque answer is a cross-origin file the browser may keep but not read: still a success
const usable = response => !!response && (response.ok || response.type === "opaque");

async function keepCopy(cache, url, mode) {
  try {
    // a cross-origin file such as the style script is asked for the way the page asks for it
    // (no-cors), a font file the way the browser asks for it (cors)
    const request = new Request(url, { mode: mode || (url.startsWith(self.location.origin) ? "same-origin" : "no-cors") });
    const response = await fetch(request);
    if (usable(response)) await cache.put(url, response);
  } catch (err) {
    console.warn("[offline] could not keep a copy of", url);
  }
}

// The web fonts' style sheet is asked for in cors mode, so that its text can be read and the font
// files it names can be kept as well. Should the server refuse that, the sheet alone is kept.
async function keepFonts(cache) {
  try {
    const sheet = await fetch(FONTS_CSS, { mode: "cors" });
    if (!sheet.ok) throw new Error("HTTP " + sheet.status);
    const text = await sheet.clone().text();
    await cache.put(FONTS_CSS, sheet);
    const files = new Set(text.match(/https:\/\/fonts\.gstatic\.com\/[^)\s'"]+/g) || []);
    await Promise.all([...files].map(url => keepCopy(cache, url, "cors")));
  } catch (err) {
    console.warn("[offline] could not read the web fonts' style sheet:", err.message);
    await keepCopy(cache, FONTS_CSS);
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(PRECACHE);
    await Promise.all(SHELL.map(url => keepCopy(cache, url)));
    await keepFonts(cache);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => /^ce-(page|assets)-/.test(n) && n !== PRECACHE && n !== RUNTIME)
      .map(n => caches.delete(n)));                    // copies of an earlier version
    await self.clients.claim();                        // take the open page under control right away
  })());
});

// addresses the game page may be asked by: without a query, and the folder when the page is its index
function pageKeys(url) {
  const plain = url.origin + url.pathname;
  const keys = [plain];
  if (plain === SCOPE || plain === SCOPE + "index.html") keys.push(SCOPE);
  return keys;
}

// the game page: network copy while the network answers within NET_WAIT_S seconds, the saved copy
// when it is slow or down. The network copy replaces the saved one whenever it arrives intact.
async function page(request) {
  const cache = await caches.open(PRECACHE);
  const saved = await caches.match(request, { ignoreSearch: true })
    || await cache.match(SCOPE) || await cache.match(SCOPE + "index.html");
  let timer;
  const fresh = fetch(request).then(async (response) => {
    if (!response.ok) throw new Error("HTTP " + response.status);
    await Promise.all(pageKeys(new URL(request.url)).map(key => cache.put(key, response.clone())));
    return response;
  });
  try {
    if (!saved) return await fresh;                      // first start: only the network can help
    return await Promise.race([fresh, new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("network too slow")), NET_WAIT_S * 1000);
    })]);
  } catch (err) {
    if (saved) return saved;
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function copyFirst(request) {
  const hit = await caches.match(request, { ignoreSearch: true, ignoreVary: true });
  if (hit) return hit;
  const response = await fetch(request);
  if (usable(response)) {
    try {
      const cache = await caches.open(RUNTIME);
      await cache.put(request, response.clone());
    } catch (err) {
      console.warn("[offline] could not cache", request.url, err);
    }
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  if (request.mode === "navigate") {
    if (new URL(request.url).origin !== self.location.origin) return;
    event.respondWith(page(request));
  } else if (request.url.startsWith(self.location.origin) || CDN.some(url => request.url.startsWith(url))) {
    event.respondWith(copyFirst(request));
  }
});
