/**
 * Service Worker - Offline Caching (v3)
 * Network-first strategy with static asset caching
 */

const CACHE_NAME = "kwm-cache-v3";
const CACHED_URLS = [
    "/",
    "index.html",
    "app.js",
    "app.css",
    "manifest.webmanifest",
    "favicon.ico",

    "img/icons/icon-72.png",
    "img/icons/icon-96.png",
    "img/icons/icon-128.png",
    "img/icons/icon-144.png",
    "img/icons/icon-152.png",
    "img/icons/icon-192.png",
    "img/icons/icon-384.png",
    "img/icons/icon-512.png",

    "img/deadplant.png",
    "logo.png",

    "https://fonts.googleapis.com/css2?family=Quicksand:wdth,wght@75..100,300..700&display=swap",
    "https://fonts.googleapis.com/icon?family=Material+Icons",
    "https://fonts.gstatic.com/s/materialicons/v143/flUhRq6tzZclQEJ-Vdg-IuiaDsNc.woff2",
];

self.addEventListener("install", function(event) {
    console.log("Service Worker installing.");
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(c) {
            return c.addAll(CACHED_URLS);
        }).catch((err)=>{
            console.error(err);
        })
    );
})


self.addEventListener("fetch", function(event) {
    if (event.request.url.includes("firestore.googleapis.com")) {
        return;
    }
    event.respondWith(
        fetch(event.request).catch(function() {
            return caches.match(event.request).then(function(response) {
                return response;
            });
        })
    );
});

self.addEventListener("activate",(event)=>{
    event.waitUntil(
        caches.keys().then((cacheNames)=>{
            return Promise.all(
                cacheNames.map((cacheName)=>{
                    if(CACHE_NAME !== cacheName && cacheName.startsWith("kwm-cache")){
                        console.log("Deleting old cache:", cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
