// End-to-end test of every local movie. Refuse remote origins to avoid
// transferring the complete library from a public host.
const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const server=require('../studio/serve.cjs')
const {lessons}=require('../docs/library.json')
const startAt=Math.max(0,Number(process.argv[2]||0))
const engine=process.env.ENGINE==='webkit'?'webkit':'chrome'
async function main(){
 const s=server()
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base='http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=engine==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true})
 const failures=[]
 try{
   const p=await browser.newPage({viewport:{width:375,height:812},hasTouch:true,locale:'de-AT'})
   p.setDefaultTimeout(15000)
   p.on('pageerror',err=>failures.push(err.message))
   const action=sel=>p.locator(sel+':visible').first().click()
   const v=p.locator('#film')
   await p.goto(base+'#clip/'+lessons[startAt].id)
   for(let j=startAt;j<lessons.length;j++){
    const l=lessons[j],q=l.quiz
    try{
     if(j>startAt)await p.evaluate(id=>location.hash='#clip/'+id,l.id)
     await p.waitForFunction(id=>{
       const v=document.querySelector('video')
       return v.currentSrc.includes('/'+id+'.mp4')&&v.readyState>=2&&!v.seeking&&v.videoWidth>0
     },l.id)
     assert.equal(await v.getAttribute('aria-label'),l.title)
     await action('#quiz')
     await p.waitForFunction(()=>document.querySelector('#filmQuiz').dataset.phase==='ask'&&!document.querySelector('video').seeking)
     await v.evaluate(e=>e.pause())
     const buttons=p.locator('#filmQuiz button')
     assert.equal(await buttons.count(),3)
     const button=buttons.nth(q.correct)
     assert.ok((await button.getAttribute('aria-label')).includes(q.choices[q.correct]))
     const r=await button.boundingBox()
     assert.ok(r.width>130&&r.height>38&&r.y>0&&r.y+r.height<812)
     await p.touchscreen.tap(r.x+r.width*.5,r.y+r.height*.5)
     assert.equal(await button.getAttribute('aria-pressed'),'true')
     await v.evaluate((e,t)=>{e.currentTime=t},q.start+q.reveal+.4)
     await p.waitForFunction(()=>document.querySelector('#filmQuiz').dataset.phase==='reveal'&&!document.querySelector('video').seeking&&document.querySelector('video').readyState>=2)
     const result=await p.evaluate(id=>JSON.parse(localStorage.getItem('lernstrom-v1')).film[id],l.id)
     assert.deepEqual(result,{total:1,right:1,review:false})
     if(j%10===9)console.log(engine,j+1,'quizzes checked')
    }catch(error){
     console.log(engine,'failed at',l.id,j,await p.evaluate(()=>{const v=document.querySelector('video');return {time:v.currentTime,ready:v.readyState,seek:v.seeking,msg:v.error?.message,quiz:document.querySelector('#filmQuiz').dataset.phase}}))
     throw error
    }
   }
   assert.deepEqual(failures,[])
   console.log(engine,lessons.length-startAt,'actual decodes, taps and scored reveals passed.')
 }finally{await browser.close();s.close()}
}
main().catch(e=>{console.error(e);process.exit(1)})
