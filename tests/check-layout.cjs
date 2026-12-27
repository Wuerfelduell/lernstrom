const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path')
const server=require('../studio/serve.cjs')
const out=path.join(__dirname,'../studio/out')
fs.mkdirSync(out,{recursive:true})
async function run(){
 const s=server()
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base='http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',headless:true})
 try{
 for (const [width,height] of [[1440,900],[390,844],[360,640],[320,568],[768,1024],[844,390],[1024,768],[412,915]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<1000})
  page.on('pageerror',e=>console.log('Error',e.message))
  page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,250))})
  await page.goto(base+'#clip/drehung')
  await page.waitForFunction(()=>document.querySelector('#film').readyState>=2||!document.querySelector('#error').hidden,null,{timeout:8500})
  await page.evaluate(async()=>{const v=document.querySelector('video');v.currentTime=2.2;await document.fonts.ready})
  await page.waitForTimeout(300)
  console.log(width,height,await page.evaluate(()=>{
    let sel=['.reel','.movie','.screen','.actions','.rail nav','.notes']
    return [document.querySelector('video').paused,document.body.scrollWidth,document.querySelector('video').currentTime,...sel.map(s=>{let b=document.querySelector(s).getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(Math.round).join(',')})].join(' ')
  }))
  await page.screenshot({path:path.join(out,'layout-'+width+'.png')})
  if(width===390)for(const id of ['quiz','guide','topics','stats']){
    await page.locator('[data-act="'+id+'"]:visible').first().click()
    await page.screenshot({path:path.join(out,'panel-'+id+'.png')})
    await page.locator('#close').click()
  }
  await page.close()
 }
 }finally{await browser.close();s.close()}
}
run().catch(e=>{console.error(e.message);process.exit(1)})
