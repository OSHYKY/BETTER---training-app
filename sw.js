"use strict";
const CACHE="better-training-app-v20";
const CACHE_PREFIX="better-training-app-";
const LEGACY_CACHES=["better-training-v14","better-training-v15","better-training-v16","better-training-v17","better-training-v18","better-training-v19"];
const ASSETS=["./","./index.html","./privacy.html","./css/planner.css","./js/planner.js","./js/training-engine.js","./js/progression-engine.js","./js/training-intelligence-engine.js","./js/plan-audit-engine.js","./js/strava-import.js","./js/sleep-engine.js","./workouts.html","./workout-builder.html","./css/builder.css","./js/workout-builder.js","./css/workouts.css","./js/workouts.js","./interval.html","./css/styles.css","./js/app.js","./manifest.json","./icons/icon.svg"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>(key.startsWith(CACHE_PREFIX)||LEGACY_CACHES.includes(key))&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url),scopePath=new URL(self.registration.scope).pathname;
  if(url.origin!==self.location.origin||!url.pathname.startsWith(scopePath))return;
  event.respondWith((async()=>{
    try{
      const response=await fetch(request);
      if(response&&response.ok&&response.type!=="opaque"){const cache=await caches.open(CACHE);await cache.put(request,response.clone());}
      return response;
    }catch(error){
      const cached=await caches.match(request);
      if(cached)return cached;
      if(request.mode==="navigate")return (await caches.match(new URL("index.html",self.registration.scope).href))||Response.error();
      return Response.error();
    }
  })());
});
