const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const server=require('../studio/serve.cjs')
const fs=require('node:fs')
async function run(){
 const s=server()
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base=process.env.APP_URL||'http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=process.env.ENGINE==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true})
 const failures=[]
 try{
   const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,locale:'de-AT'})
   page.on('pageerror',err=>failures.push(err.message))
   page.setDefaultTimeout(20000)
   await page.goto(base+'#clip/drehung')
   const lib=await page.evaluate(async()=>await (await fetch('library.json')).json())
   assert.ok(lib.lessons.every(l=>l.quiz&&l.unit!=='mm'&&l.unit!=='chem'))
   const q=lib.lessons.find(l=>l.id==='drehung').quiz
   const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('lernstrom-v1')||'{}').film?.drehung)
   const ready=()=>page.waitForFunction(()=>document.querySelector('video').readyState>=2)
   const seek=async time=>{
      await page.waitForFunction(()=>!document.querySelector('video').seeking)
      await page.locator('video').evaluate((v,t)=>{v.pause();v.currentTime=t},time)
      try{
        await page.waitForFunction(t=>{const v=document.querySelector('video');return Math.abs(v.currentTime-t)<.12&&!v.seeking},time)
      }catch(err){
        console.log('Seek target',time,await page.locator('video').evaluate(v=>({time:v.currentTime,paused:v.paused,pending:v.seeking,ready:v.readyState,message:v.error?.message})))
        throw err
      }
   }
   const ask=async()=>{
      await page.locator('#quiz').click()
      await page.locator('#filmQuiz[data-phase="ask"]').waitFor()
      await seek(q.start+q.askEnd+.15)
   }
   const tap=async n=>{
      const b=page.locator('.film-choice').nth(n)
      const r=await b.boundingBox()
      await page.touchscreen.tap(r.x+r.width*.5,r.y+r.height*.5)
      assert.equal(await b.getAttribute('aria-pressed'),'true')
   }
   const reveal=async()=>{
     await seek(q.start+q.reveal+.4)
     await page.locator('#filmQuiz[data-phase="reveal"]').waitFor()
   }
   await ready()
   await ask();await reveal()
   assert.equal(await state(),undefined)
   fs.mkdirSync('studio/out',{recursive:true})
   for(const [width,height] of [[320,568],[844,390],[1440,900],[390,844]]){
     await page.setViewportSize({width,height})
     await ask();await tap(2);await tap(0)
     assert.equal(await state(),undefined)
     if(width===390)await page.screenshot({path:'studio/out/panel-tap.png'})
   }
   await reveal()
   assert.deepEqual(await state(),{total:1,right:0,review:true})
   assert.equal(await page.locator('.film-choice.miss').count(),1)
   await page.screenshot({path:'studio/out/panel-reveal.png'})
   await seek(q.start+1);await reveal()
   assert.equal((await state()).total,1)
   await page.locator('#nav [data-act="stats"]').click()
   await page.locator('[data-act="repeat"]').click()
   await page.locator('#sheet .lesson-row').first().click()
   await page.locator('#filmQuiz[data-phase="ask"]').waitFor()
   await seek(q.start+1);await tap(q.correct);await reveal()
   assert.deepEqual(await state(),{total:2,right:1,review:false})
   await page.reload();await ready()
   assert.equal((await state()).right,1)
   await ask();await page.keyboard.press('2')
   await seek(q.start+q.reveal-.75)
   await page.locator('#play').click()
   await page.locator('#filmQuiz[data-phase="reveal"]').waitFor()
   assert.equal((await state()).right,2)
   await page.locator('#nav [data-act="stats"]').click()
   await page.locator('#sheet [data-act="settings"]').click()
   const pref=page.locator('[data-setting="think"]')
   assert.equal(await pref.isChecked(),false)
   await pref.check()
   assert.equal(await page.locator('[data-setting="advance"]').isChecked(),true)
   await page.locator('#sheet [data-act="close"]').first().click()
   await page.reload();await ready()
   async function pauseAtQuestion(){
     await ask();await seek(q.start+q.askEnd-.3)
     await page.locator('#play').click()
     await page.locator('#filmQuiz.thinking').waitFor()
     const pause=await page.locator('#film').evaluate(v=>({at:v.currentTime,paused:v.paused}))
     assert.ok(pause.paused&&pause.at>q.start+q.askEnd&&pause.at<q.start+q.reveal)
   }
   await pauseAtQuestion()
   await page.screenshot({path:'studio/out/panel-thinking.png'})
   await page.locator('#unlock').click()
   assert.ok(await page.locator('#film').evaluate((v,t)=>!v.muted&&v.paused&&v.currentTime>t,q.start+q.askEnd))
   assert.equal(await page.locator('#filmQuiz.thinking').count(),1)
   await tap(q.correct)
   await page.locator('#filmQuiz[data-phase="reveal"]').waitFor()
   assert.deepEqual(await state(),{total:4,right:3,review:false})
   // Skipping and choosing before the question ends should not block playback.
   await pauseAtQuestion()
   await page.locator('#play').click()
   await page.locator('#filmQuiz[data-phase="reveal"]').waitFor()
   assert.deepEqual(await state(),{total:4,right:3,review:false})
   await ask();await seek(q.start+q.askEnd-.35);await tap(q.correct)
   assert.equal(await page.locator('#film').evaluate(v=>v.paused),true)
   await page.locator('#play').click()
   await page.locator('#filmQuiz[data-phase="reveal"]').waitFor()
   assert.deepEqual(await state(),{total:5,right:4,review:false})
   assert.deepEqual(failures,[])
   console.log(lib.lessons.length,'lessons with quiz data. Sample passed tap targets, skip, reselection, correction, natural reveal, persistence, keyboard and optional thinking time.')
 }finally{await browser.close();s.close()}
}
run().catch(e=>{console.error(e);process.exit(1)})
