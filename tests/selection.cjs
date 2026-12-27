const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const server=require('../studio/serve.cjs')
async function run(){
 const s=server()
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base=process.env.APP_URL||'http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=process.env.ENGINE==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true})
 const failures=[]
 try{
   const p=await browser.newPage({viewport:{width:375,height:812},hasTouch:true,locale:'de-AT'})
   p.on('pageerror',err=>failures.push(err.message))
   p.setDefaultTimeout(16000)
   await p.addInitScript(()=>{
     Object.defineProperty(navigator,'clipboard',{value:{writeText:async value=>{window.copied=value}}})
   })
   const ids=['gauss','rang','exponent','logarithmus']
   const prefix='#mix/'+ids.join(',')+'/'
   await p.goto(base+'#mix/'+ids.join(','))
   async function ready(){
     await p.waitForFunction(()=>{
       const v=document.getElementById('film')
       return v&&v.readyState>=2&&v.currentSrc.includes('/'+location.hash.split('/').pop()+'.mp4')
     })
     return p.evaluate(()=>location.hash)
   }
   const act=k=>p.locator('[data-act="'+k+'"]:visible').first().click()
   const check=async()=>{
     const hash=await ready()
     assert.ok(hash.startsWith(prefix),hash)
     const id=hash.slice(prefix.length)
     assert.ok(ids.includes(id))
     return id
   }
   const order=[await check()]
   for(let j=1;j<ids.length;j++){
     await p.keyboard.press('ArrowDown')
     order.push(await check())
   }
   assert.deepEqual(order.slice().sort(),ids.slice().sort())
   await p.reload()
   assert.equal(await check(),order.at(-1))
   await act('filter');await act('shareSelection')
   const copy=await p.evaluate(()=>window.copied)
   const url=new URL(copy)
   assert.equal(url.search,'')
   assert.equal(url.origin+url.pathname,base)
   assert.deepEqual(url.hash.split('/')[1].split(',').sort(),ids.slice().sort())
   assert.equal(url.hash.split('/')[2],order.at(-1))
   await p.keyboard.press('Escape')
   await p.evaluate(()=>{location.hash='mix/bedingt,mittelwert/bedingt'})
   await p.waitForFunction(()=>document.querySelector('#film').currentSrc.includes('bedingt.mp4'))
   assert.equal(await ready(),'#mix/bedingt,mittelwert/bedingt')
   await p.keyboard.press('ArrowDown')
   assert.equal(await ready(),'#mix/bedingt,mittelwert/mittelwert')
   await p.evaluate(()=>{location.hash='clip/bedingt'})
   assert.equal(await ready(),'#clip/bedingt')
   await act('filter')
   assert.equal(await p.locator('[data-act="shareSelection"]').count(),0)
   await p.goto(base+'?test=1#mix/gauss,%3Cbad%3E')
   assert.ok((await ready()).startsWith('#clip/'))
   await p.goto(base+'?test=2#mix/gauss,alt,rang/rang')
   assert.equal(await ready(),'#mix/gauss,rang/rang')
   await act('filter')
   await p.locator('#sheet [data-act="choose"][data-key="all"]').click()
   assert.ok((await ready()).startsWith('#clip/'))
   assert.deepEqual(failures,[])
   console.log((process.env.ENGINE||'chrome')+' selection links, round, reload, copy, new hash, missing IDs and exit verified.')
 }finally{await browser.close();s.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
