

self.addEventListener("install",(event)=>{
    console.log("service worker is installed");
});

self.addEventListener("activate",(event)=>{
    console.log("service worker is activated");
});

self.addEventListener("fetch",(event)=>{
    console.log("service worker is fetched");
});