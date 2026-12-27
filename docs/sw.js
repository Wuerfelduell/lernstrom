const VERSION='lernstrom-shell-f6b71b042c903b3b'
const revision=VERSION.split('-').pop()
const FAVORITES='lernstrom-saved-v1'
const SCOPE=self.registration.scope
const URLS=["app.js","engine.js","film-quiz.js","fonts/ibm-plex-mono.woff2","fonts/manrope-500.woff2","fonts/manrope-600.woff2","fonts/manrope-700.woff2","fonts/manrope-800.woff2","fonts/space-grotesk-700.woff2","icon-192.png","icon-512.png","icons.js","index.html","manifest.webmanifest","mark.svg","panels.css","phone.css","player.js","practice.js","rounds.js","selftest.js","style.css","topics.js","worksheets.js","library.json"]
const core=URLS.concat(['']).map(s=>new URL(s,SCOPE).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const shell=await caches.open(VERSION)
  // Use fresh, release-specific requests for installation. A partial rollout
  // must leave the previous working offline copy in control.
  await Promise.all(core.map(async url=>{
    const r=await fetch(url+'?release='+revision,{cache:'reload'})
    if(!r.ok)throw Error('Missing asset')
    if(url.endsWith('/library.json')&&(await r.clone().json()).version!==revision)throw Error('Stale catalogue')
    await shell.put(url,r)
  }))
  await self.skipWaiting()
})()))
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('lernstrom-shell-')&&key!==VERSION)await caches.delete(key)
  await self.clients.claim()
})()))
async function localVideo(response,range){
 if(!range)return response
 const bytes=await response.arrayBuffer(),n=bytes.byteLength
 const parts=/^bytes=(\d*)-(\d*)$/.exec(range.trim())
 if(!parts||!(parts[1]||parts[2]))return response416(n)
 let lo=parts[1]?Number(parts[1]):Math.max(0,n-Number(parts[2]))
 let hi=parts[1]&&parts[2]?Math.min(Number(parts[2]),n-1):n-1
 if(lo>=n||hi<lo)return response416(n)
 return new Response(bytes.slice(lo,hi+1),{status:206,headers:{
  'Content-Range':'bytes '+lo+'-'+hi+'/'+n,'Accept-Ranges':'bytes','Content-Length':String(hi-lo+1),'Content-Type':'video/mp4'
 }})
}
function response416(n){return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}})}
self.addEventListener('fetch',ev=>{
 const req=ev.request
 if(req.method!=='GET'||!req.url.startsWith(SCOPE))return
 const rel=req.url.slice(SCOPE.length)
 if(rel.startsWith('media/')||rel.startsWith('posters/')||rel.startsWith('cards/')){
   ev.respondWith((async()=>{
     const hit=await (await caches.open(FAVORITES)).match(req.url)
     if(!hit)return fetch(req)
     return rel.startsWith('media/')?localVideo(hit,req.headers.get('range')):hit
   })())
   return
 }
 const url=req.mode==='navigate'?SCOPE:new URL(req.url.split('?')[0]).href
 if(!core.includes(url))return
 ev.respondWith((async()=>{
   const cache=await caches.open(VERSION)
   async function fallback(){
     const hit=await cache.match(url)
     if(!hit||!url.endsWith('/library.json'))return hit
     return new Response(hit.body,{headers:{'Content-Type':'application/json','X-Lernstrom-Offline':'yes'}})
   }
   try{
     const r=await fetch(req)
     if(r.ok)return r
     return (await fallback())||r
   }catch{return (await fallback())||Response.error()}
 })())
})
