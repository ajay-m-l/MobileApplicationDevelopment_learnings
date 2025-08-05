


self.addEventListener("install",(event)=>{
    console.log("service worker is installed")
    event.waitUntil(
        caches.open("my_cache")
        .then((cache)=>{
    return cache.addAll([
        "/",
        "/index.html",
        "/manifest.json",
        "/sw.js",
        "/images/bubblechart.png",
        "/images/linechart.png",
        "/images/treeGraph.png"
    ]);
        })
           /*.then(() => {
                console.log("All files cached successfully");
            })
            .catch((error) => {
                console.error("Failed to cache files:", error);
                // Log which specific file might be causing issues
                console.error("Check if all files exist at the specified paths");
            })*/
    )
}
);

self.addEventListener("activate",(event)=>{
    console.log("service worker is activated");
});

self.addEventListener("fetch",(event)=>{
    event.respondWith(
        caches.match(event.request).then((response)=>{
            return response || fetch(event.request).then((response)=>{
                console.log("fetched from netwrok");
                return caches.open("my_cache").then((cache)=>{
                    cache.put(event.request,response.clone());
                    return response;
                });
            }).catch((err) => {
                console.error("Fetch failed (offline?):", err);
                // Optional: Return fallback here
            });
        })
    );
});