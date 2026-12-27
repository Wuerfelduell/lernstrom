const assert=require('node:assert/strict')
const http=require('node:http')
const fs=require('node:fs')
const {chromium,webkit}=require('playwright')
const {lessons,version}=require('../docs/library.json')
const server=require('../studio/serve.cjs')()
async function main(){
 let old=true,badRollout=false
 const stale='0000000000000001',clip='drehung'
 const handler=server.listeners('request')[0]
 const s=http.createServer((req,res)=>{
   const url=new URL(req.url,'http://127.0.0.1')
   if(url.pathname.endsWith('/release.json')){
     res.setHeader('content-type','application/json')
     res.end(JSON.stringify({version:old?stale:version,count:lessons.length-(old?1:0)}));return
   }
   if((old||badRollout&&url.searchParams.has('release'))&&url.pathname.endsWith('/library.json')){
     res.setHeader('content-type','application/json')
     const data={...require('../docs/library.json'),lessons:lessons.slice(0,-1),version:stale}
     res.end(JSON.stringify(data));return
   }
   if(old&&url.pathname.endsWith('/sw.js')){
     res.setHeader('content-type','text/javascript')
     res.end(fs.readFileSync(require.resolve('../docs/sw.js'),'utf8').replace(version,stale));return
   }
   handler(req,res)
 })
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base='http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=process.env.ENGINE==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true})
 const ctx=await browser.newContext({hasTouch:true,viewport:{width:390,height:844}})
 try{
   const p=await ctx.newPage(),errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.setDefaultTimeout(20000)
   const act=key=>p.locator('[data-act="'+key+'"]:visible').first().click()
   const loaded=()=>p.waitForFunction(()=>navigator.serviceWorker.controller&&document.querySelector('video').readyState>=2)
   const controller=async v=>p.waitForFunction(t=>navigator.serviceWorker.controller?.scriptURL.endsWith(t),v)
   await p.goto(base+'#clip/'+clip)
   await loaded();await controller(stale)
   await act('save')
   await act('saved');await act('offline')
   await p.waitForFunction(()=>document.getElementById('cacheStatus').textContent.includes('offline verfügbar'))
   await act('close')
   const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('lernstrom-v1')).saved)
   assert.deepEqual(await saved(),[clip])
   // A bad installation cannot displace the previous offline shell.
   old=false;badRollout=true
   await p.evaluate(async version=>{
     const reg=await navigator.serviceWorker.register('./sw.js?v='+version,{updateViaCache:'none'})
     const w=reg.installing
     if(!w||w.state==='redundant')return
     await new Promise(resolve=>w.addEventListener('statechange',()=>{if(['redundant','activated'].includes(w.state))resolve()}))
   },version)
   assert.ok(await p.evaluate(v=>navigator.serviceWorker.controller.scriptURL.endsWith(v),stale))
   badRollout=false
   await act('stats');await p.locator('#sheet [data-act="settings"]').click()
   const nav=p.waitForEvent('domcontentloaded')
   await p.locator('[data-act="refresh"]').click()
   await nav;await loaded();await controller(version)
   assert.deepEqual(await saved(),[clip])
   assert.equal(new URL(p.url()).hash,'#clip/'+clip)
   assert.equal(new URL(p.url()).search,'')
   await act('topics')
   assert.equal(await p.locator('#list .lesson-row').count(),lessons.length)
   await act('close')
   await p.waitForFunction(async v=>(await caches.keys()).filter(k=>k.startsWith('lernstrom-shell-')).join('')==='lernstrom-shell-'+v,version)
   const newCatalog=await p.evaluate(async v=>await (await (await caches.open('lernstrom-shell-'+v)).match('./library.json')).json(),version)
   assert.equal(newCatalog.lessons.length,lessons.length)
   assert.equal(await p.evaluate(async()=>!!(await (await caches.open('lernstrom-saved-v1')).keys()).find(k=>k.url.includes('/media/drehung.mp4'))),true)
   assert.deepEqual(errors,[])
   console.log('Offline cache versioning, incomplete deployment, reload, bookmarks, downloads and clip link passed.')
 }finally{await browser.close();s.close()}
}
main().catch(e=>{console.error(e);process.exit(1)})
