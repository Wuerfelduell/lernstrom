const {webkit,chromium}=require('playwright')
const server=require('../studio/serve.cjs')
async function run(){
 const s=server()
 await new Promise(r=>s.listen(0,'127.0.0.1',r))
 const base='http://127.0.0.1:'+s.address().port+'/lernstrom/'
 const browser=process.env.ENGINE==='webkit'?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true})
 try{
   const page=await browser.newPage()
   await page.goto(base+'mark.svg')
   const info=await page.evaluate(async()=>{
     const r=await fetch('./media/amplitude.mp4'),blob=await r.blob()
     const file=new File([await blob.arrayBuffer()],'video.mp4',{type:'video/mp4'})
     const url=URL.createObjectURL(blob)
     const sources=[['http','./media/amplitude.mp4'],['blob',url],['file',URL.createObjectURL(file)],['data',await new Promise(r=>{const rd=new FileReader();rd.onload=()=>r(rd.result);rd.readAsDataURL(blob)})]]
     const result={mse:!!window.MediaSource,codec:!!window.VideoDecoder,mime:blob.type}
     for(const [k,v] of sources){
       const el=document.createElementNS('http://www.w3.org/1999/xhtml','video')
       el.muted=true;el.playsInline=true
       const waited=new Promise(next=>{el.onplaying=()=>next('ok');el.onerror=()=>next([el.error?.code,el.error?.message]);setTimeout(()=>next('timeout'),6500)})
       el.src=v;el.play().catch(()=>{})
       result[k]=await waited
       el.pause();el.removeAttribute('src');el.load()
     }
     return result
   })
   console.log(info)
 }finally{await browser.close();s.close()}
}
run().catch(e=>{console.error(e);process.exit(1)})
