const {chromium}=require('playwright')
async function run(){
 const browser=await chromium.launch({channel:'chrome',headless:true})
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true})
 const p=await ctx.newPage()
 try{
  p.on('response',r=>{if(/(drehung|library\.json|sw\.js)/.test(r.url()))console.log(r.url().split('/').at(-1),r.status(),r.headers()['content-length'],r.headers()['content-encoding'],r.headers()['content-range'],r.fromServiceWorker())})
  p.on('requestfailed',r=>console.log(r.url().split('/').at(-1),r.failure().errorText))
  p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
  p.on('pageerror',e=>console.log(e.message))
  await p.goto('https://wuerfelduell.github.io/lernstrom/#clip/drehung')
  await p.waitForFunction(()=>navigator.serviceWorker.controller!==null)
  await p.click('#save')
  await p.locator('nav [data-act="saved"]').click()
  await p.click('[data-act="offline"]')
  await p.waitForFunction(()=>{const s=document.querySelector('#cacheStatus')?.innerText;return !!s&&!s.includes('Speichere')})
  console.log(await p.locator('#cacheStatus').textContent())
  console.log(await p.evaluate(async()=>{
    const video=document.querySelector('video')
    const cache=await caches.open('lernstrom-saved-v1')
    const out=[(await cache.keys()).map(x=>x.url.split('/').at(-1))]
    for(const url of [video.poster,video.src]){
      try{
        const r=await fetch(url,{cache:'no-store'})
        const bytes=await r.clone().arrayBuffer()
        out.push([r.status,r.headers.get('Content-Length'),bytes.byteLength,r.headers.get('Content-Type'),r.headers.get('Vary')])
        await cache.put(url,r)
      }catch(e){out.push(e.message)}
    }
    return out
  }))
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e.message);process.exit(1)})
