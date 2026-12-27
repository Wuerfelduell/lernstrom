const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
const server=require('../studio/serve.cjs')
const out=path.join(__dirname,'../studio/out')
fs.mkdirSync(out,{recursive:true})
async function run(){
 const s=server()
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base='http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',headless:true})
 const errors=[]
 try{
 for (const [width,height] of [[1440,900],[390,844],[360,640],[320,568],[768,1024],[844,390],[1024,768],[412,915]]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<1000})
  page.on('pageerror',e=>errors.push(e.message))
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
  const bounds=await page.evaluate(()=>{
    const r=document.querySelector('video').getBoundingClientRect()
    return {right:r.right,left:r.left,top:r.top,bottom:r.bottom,width:document.documentElement.scrollWidth}
  })
  assert.ok(bounds.width<=width+1&&bounds.right<=width+1&&bounds.left>=-1&&bounds.top>=-1&&bounds.bottom<=height+1)
  if([320,390,844,1440].includes(width))for(const id of ['guide','quiz','topics','stats','filter']){
    if(id==='quiz'){
      await page.locator('[data-act="guide"]:visible').first().click()
      await page.locator('#sheet [data-act="quiz"]').first().click()
    }else if(id==='filter'&&width>=1000){
      await page.locator('#quick [data-key="pruefung"]').waitFor()
      assert.doesNotMatch(await page.locator('#quick').innerText(),/Marketing|Chemie/)
      continue
    }
    else await page.locator('[data-act="'+id+'"]:visible').first().click()
    await page.locator('#sheet[open]').waitFor()
    assert.ok(await page.locator('#content').evaluate(e=>e.scrollWidth<=e.clientWidth+1))
    if(id==='topics'||id==='filter')assert.doesNotMatch(await page.locator('#content').innerText(),/Marketing|Chemie/)
    if(width===390)await page.screenshot({path:path.join(out,'panel-'+id+'.png')})
    await page.locator('#close').click()
  }
  await page.close()
 }
 assert.deepEqual(errors,[])
 }finally{await browser.close();s.close()}
}
run().catch(e=>{console.error(e.message);process.exit(1)})
