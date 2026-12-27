const {webkit,chromium}=require('playwright')
const server=require('../studio/serve.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
async function run(){
 const s=server()
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base=process.env.APP_URL||'http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=process.env.ENGINE==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true})
 try{
   const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,locale:'de-AT'})
   page.on('pageerror',err=>console.error(err.message))
   page.on('response',r=>{if(r.url().includes('mp4'))console.log('received',r.status(),r.headers()['content-range'])})
   await page.goto(base+'#clip/drehung')
   const v=page.locator('video')
   await page.waitForFunction(()=>document.querySelector('video').readyState>=2)
   const frame=()=>v.evaluate(video=>{
     const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
     canvas.width=36;canvas.height=64
     ctx.drawImage(video,0,0,36,64)
     const px=ctx.getImageData(0,0,36,64).data
     return {w:video.videoWidth,h:video.videoHeight,rendered:[video.clientWidth,video.clientHeight],time:video.currentTime,duration:video.duration,enabled:!video.paused,colors:new Set(px).size,checksum:px.reduce((s,n,i)=>s+n*i,0)}
   })
   const first=await frame();console.log(first)
   await page.waitForFunction(()=>document.querySelector('video').currentTime>1.3,undefined,{timeout:8500})
   const second=await frame();console.log(second)
   fs.mkdirSync('studio/out',{recursive:true})
   await page.screenshot({path:'studio/out/decode-'+(process.env.ENGINE||'chrome')+'.png'})
   assert.ok(second.colors>35,'video pixels unavailable')
   assert.notEqual(first.checksum,second.checksum)
   assert.ok(Math.abs(second.duration-require('../studio/catalog.cjs').lessons[0].seconds)<.1)
 }finally{await browser.close();s.close()}
}
run().catch(e=>{console.error(e);process.exit(1)})
