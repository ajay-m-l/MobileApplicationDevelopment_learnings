

self.addEventListener("install",(e)=>{
    console.log("service worker is installed");
    e.waitUntil(
        caches.open("stock").then((cache)=>{
            cache.addAll(
                "/",
                "images/barGraph.png",
                "images/KPI.png",
                "/index.html",
                "manifest.json",
                "sw.js"
            )
        }).catch((err)=>{
            console.log(err);
        })
    )
})

self.addEventListener("activate",(e)=>{
    console.log("service worker is activated");
})

self.addEventListener("fetch",(e)=>{
    console.log("service worker is fetched");
    e.respondWith(
        caches.match(e.request).then((response)=>{
            return response|| fetch(e.request);
        }).catch((err)=>{
            console.log(err);
        })
    );
});