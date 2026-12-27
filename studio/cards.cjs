/* Compact, independently browsable key frames for each calculation. */
const {createCanvas}=require('@napi-rs/canvas')
const {makeFrame}=require('./art/compose.cjs')
const {lessons}=require('./catalog.cjs')
const fs=require('node:fs'),path=require('node:path')
const out=path.join(__dirname,'../docs/cards')
fs.mkdirSync(out,{recursive:true})
const ids=process.argv.slice(2)
const width=640,height=560
for(const l of lessons){
 const file=path.join(out,l.id+'.webp')
 if(ids.length?!ids.includes(l.id):fs.existsSync(file))continue
 const sheet=createCanvas(width*l.scenes.length,height),c=sheet.getContext('2d')
 const frame=makeFrame(l)
 l.scenes.forEach((s,i)=>{
   const at=s.snapshot??.94
   const source=frame(s.start+(s.end-s.start)*at)
   c.drawImage(source,40,278,width,height,width*i,0,width,height)
 })
 fs.writeFileSync(file,sheet.toBuffer('image/webp',89))
 console.log(l.id,Math.round(fs.statSync(file).size/1000)+' kB')
}
