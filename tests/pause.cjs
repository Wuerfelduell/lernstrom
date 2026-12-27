// Repeat the paused tap -> seek -> reveal transition with audio enabled.
const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const server=require('../studio/serve.cjs')
const {lessons}=require('../docs/library.json')
const id='drehung',q=lessons.find(l=>l.id===id).quiz
async function test(){
 const s=server()
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base='http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=process.env.ENGINE==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true})
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,locale:'de-AT'})
 p.setDefaultTimeout(15500)
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 try{
   await p.addInitScript(()=>{
     localStorage.setItem('lernstrom-v1',JSON.stringify({version:1,settings:{think:true}}))
     window.trace=[]
     window.addEventListener('DOMContentLoaded',()=>{
       const v=document.getElementById('film'),r=document.getElementById('filmQuiz')
       const log=t=>window.trace.push([t,v.currentTime.toFixed(3),Number(v.seeking),Number(v.paused),r.dataset.phase,[...r.querySelectorAll('button')].map(b=>b.ariaPressed==='true'?'*':'-').join('')])
       for(const name of ['timeupdate','seeking','seeked','playing','pause','play','ended','loadedmetadata','volumechange'])v.addEventListener(name,()=>log(name))
       new MutationObserver(()=>log('update')).observe(r,{attributes:true,subtree:true,attributeFilter:['aria-pressed','class','data-phase']})
     })
   })
   await p.goto(base+'#clip/'+id)
   await p.waitForFunction(()=>document.querySelector('video').readyState>=2)
   const n=Number(process.argv[2]||10)
   for(let j=0;j<n;j++){
     await p.evaluate(()=>{window.trace=[]})
     await p.locator('#quiz').click()
     await p.locator('#filmQuiz[data-phase="ask"]').waitFor()
     await p.waitForFunction(()=>!document.querySelector('#film').seeking)
     await p.locator('#film').evaluate((v,t)=>{v.currentTime=t},q.start+q.askEnd-.14)
     await p.locator('#filmQuiz.thinking').waitFor()
     if(j===0)await p.locator('#unlock').click()
     const el=p.locator('.film-choice').nth(q.correct)
     const r=await el.boundingBox()
     await p.touchscreen.tap(r.x+r.width*.5,r.y+r.height*.5)
     await p.locator('#filmQuiz[data-phase="reveal"]').waitFor()
     const result=await p.evaluate(id=>JSON.parse(localStorage.getItem('lernstrom-v1')).film?.[id],id)
     assert.deepEqual(result,{total:j+1,right:j+1,review:false},'tap after pause '+(j+1)+' scored exactly once')
   }
   assert.deepEqual(errors,[])
   console.log((process.env.ENGINE||'chrome')+' passed '+n+' consecutive taps after the thinking pause')
 }catch(e){console.error(JSON.stringify(await p.evaluate(()=>window.trace?.slice(-24))));throw e}
 finally{await browser.close();s.close()}
}
test().catch(e=>{console.error(e);process.exit(1)})
