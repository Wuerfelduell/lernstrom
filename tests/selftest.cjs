const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const server=require('../studio/serve.cjs')
const {lessons}=require('../docs/library.json')
const {initial}=require('../docs/engine.js')
const engine=process.env.ENGINE==='webkit'?'webkit':'chrome'
async function main(){
 const s=server()
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base=process.env.APP_URL||'http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=engine==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true})
 const failures=[]
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,locale:'de-AT'})
 p.on('pageerror',err=>failures.push(err.message))
 p.setDefaultTimeout(18000)
 const target=m=>p.locator('[data-act="'+m+'"]:visible').first()
 const act=m=>target(m).click()
 const id=()=>p.evaluate(()=>location.hash.split('/').pop())
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('lernstrom-v1')))
 const v=p.locator('#film')
 const ready=()=>p.waitForFunction(()=>{
    const v=document.querySelector('video')
    const active=location.hash==='#selbsttest'?v.currentSrc.includes('/media/'):v.currentSrc.includes('/'+location.hash.split('/').pop()+'.mp4')
    return active&&v.readyState>=2&&!v.seeking&&v.videoWidth>0
 })
 async function question(j,n){
   await p.waitForFunction(text=>document.getElementById('quiz').textContent.trim()===text,j+' / '+n)
   await ready()
   await p.waitForFunction(()=>document.querySelector('#filmQuiz').dataset.phase==='ask')
   assert.equal(new URL(p.url()).hash,'#selbsttest')
   const src=await v.evaluate(e=>e.currentSrc)
   return lessons.find(l=>src.includes('/'+l.id+'.mp4'))
 }
 const snap=(name)=>p.screenshot({path:'studio/out/self-'+name+'-'+engine+'.png'})
 async function answer(l,correct){
   const q=l.quiz
   await v.evaluate((e,t)=>{e.currentTime=t},q.start+q.askEnd+.3)
   await p.waitForFunction(()=>document.querySelector('#filmQuiz').classList.contains('thinking')&&document.querySelector('video').paused&&!document.querySelector('video').seeking)
   const button=p.locator('#filmQuiz button').nth((q.correct+(correct?0:1))%3)
   const box=await button.boundingBox()
   await p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2)
   await p.waitForFunction(()=>document.querySelector('#filmQuiz').dataset.phase==='reveal'&&!document.querySelector('video').seeking)
   assert.equal((await state()).film[l.id].review,!correct)
   // Trigger a real ended event after the answer. Loop was enabled before the test.
   await v.evaluate(e=>{e.currentTime=e.duration-.55})
 }
 const narrow=async()=>assert.equal(await p.locator('#content').evaluate(e=>e.scrollWidth-e.clientWidth<=1),true)
 try{
   const seed=initial()
   seed.settings.advance=false;seed.settings.loop=true
   await p.addInitScript(seed=>localStorage.setItem('lernstrom-v1',JSON.stringify(seed)),seed)
   const selection='#mix/gauss,ebene,parallel/gauss'
   await p.goto(base+selection)
   await ready()
   await act('topics');await act('rounds')
   await narrow()
   await snap('entry')
   await act('selfTest')
   const used=[]
   for(let j=1;j<=5;j++){
     const l=await question(j,5)
     console.log(engine,'question',j,l.id)
     assert.equal(l.unit==='cas',j%2===0)
     used.push(l.id)
     if(j===1){
       await act('testProgress')
       await narrow()
       await snap('mid')
       await p.locator('#content [data-act="close"]').click()
     }
     if(j===2){
       await p.keyboard.press('ArrowUp')
       const back=await question(1,5)
       assert.equal(back.id,used[0])
       assert.equal(await p.locator('#filmQuiz button[aria-pressed=true]').count(),1)
       await p.keyboard.press('ArrowDown')
       assert.equal((await question(2,5)).id,l.id)
       assert.equal((await state()).film[back.id].total,1)
     }
     if(j===3){await p.keyboard.press('ArrowDown');continue}
     await answer(l,j!==1)
   }
   assert.equal(new Set(used).size,5)
   const marks=()=>p.locator('.test-result strong').allTextContents()
   await target('testErrors').waitFor()
   assert.deepEqual(await marks(),['3','1','1'])
   assert.equal((await state()).film[used[2]],undefined)
   assert.equal(await p.locator('details.test-question').count(),4)
   await p.locator('details.miss summary').click()
   assert.ok((await p.locator('details.miss strong').textContent()).includes('Richtig ist'))
   for(const [width,height] of [[320,598],[390,844],[844,390],[768,1024],[1440,900]]){
     await p.setViewportSize({width,height})
     await narrow()
     await snap('result'+width)
   }
   await p.setViewportSize({width:390,height:844})
   await act('testErrors')
   const repeat=await question(1,1)
   assert.equal(repeat.id,used[0])
   await answer(repeat,true)
   await target('testReplay').waitFor()
   assert.deepEqual(await marks(),['1','0','0'])
   assert.deepEqual((await state()).film[repeat.id],{total:2,right:1,review:false})
   await act('testReturn')
   await ready()
   assert.equal(new URL(p.url()).hash,selection)
   assert.deepEqual((await state()).settings,seed.settings)
   assert.equal(await v.evaluate(e=>e.currentTime<15),true)
   await act('stats');await act('selfTest')
   await question(1,5)
   await act('testProgress');await act('testEnd')
   assert.deepEqual(await marks(),['0','0','5'])
   await act('testOpen')
   await question(1,5)
   await act('testProgress');await act('testEnd')
   await p.keyboard.press('Escape')
   await ready()
   assert.equal(new URL(p.url()).hash,selection)
   await p.goto(base+'?smoke#selbsttest')
   const direct=await question(1,5)
   assert.equal(direct.id,used[0])
   await p.reload()
   assert.equal((await question(1,5)).id,direct.id)
   await p.evaluate(()=>Object.defineProperty(navigator,'share',{value:data=>{window.sharedTest=data;return Promise.resolve()}}))
   await act('share')
   assert.equal(await p.evaluate(()=>window.sharedTest.url),base+'#selbsttest')
   await p.setViewportSize({width:1440,height:900})
   await snap('desktop')
   await p.setViewportSize({width:390,height:844})
   await target('testProgress').click()
   await p.locator('#content [data-act="testReturn"]').click()
   await ready()
   assert.match(await p.locator('#quiz').innerText(),/Quiz/)
   await p.evaluate(()=>{location.hash='selbsttest'})
   await question(1,5)
   await p.evaluate(()=>{location.hash='mix/gauss,ebene,parallel/gauss'})
   await ready()
   assert.equal(new URL(p.url()).hash,selection)
   assert.match(await p.locator('#quiz').innerText(),/Quiz/)
   assert.deepEqual(failures,[])
   console.log(engine,'test pause, alternating topics, taps, rewinding, scores, skips, error replay and preserved feed passed.')
 }catch(err){
   console.error(failures,await p.evaluate(()=>[location.hash,document.querySelector('#modalTitle').textContent,document.querySelector('#sheet').open,document.querySelector('#filmQuiz').dataset.phase,document.querySelector('video').currentTime]))
   await snap('error')
   throw err
 }finally{await browser.close();s.close()}
}
main().catch(e=>{console.error(e);process.exit(1)})
