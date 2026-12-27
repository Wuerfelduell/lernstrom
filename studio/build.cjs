const fs=require('node:fs'),path=require('node:path')
const {createHash}=require('node:crypto')
const {lessons,units,palettes}=require('./catalog.cjs')
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const out=path.join(__dirname,'../docs')
const read=(a)=>fs.readFileSync(path.join(out,a))
const write=(a,t)=>fs.writeFileSync(path.join(out,a),t)
async function build(){
 for(const [name,weights] of [['manrope',[500,600,700,800]],['space-grotesk',[700]]]){
  for(const weight of weights){
   const filename=name+'-latin-'+weight+'-normal.woff2'
   write('fonts/'+name+'-'+weight+'.woff2',fs.readFileSync(path.join(__dirname,'../node_modules/@fontsource',name,'files',filename)))
  }
 }
 for(const dim of [192,512]){
  const c=createCanvas(dim,dim)
  const big=await loadImage(Buffer.from(read('mark.svg').toString().replace('<svg ','<svg width="'+dim+'" height="'+dim+'" ')))
  c.getContext('2d').drawImage(big,0,0,dim,dim)
  write('icon-'+dim+'.png',c.toBuffer('image/png'))
 }
 const items=[]
 for(const l of lessons){
  const file='media/'+l.id+'.mp4'
  if(!fs.existsSync(path.join(out,file))){
    if(process.argv.includes('--preview'))continue
    throw Error('Missing media '+l.id)
  }
  const video=read(file)
  if(video.length<50000)throw Error('Incomplete file '+l.id)
  const rev=createHash('sha256').update(video).update(read('posters/'+l.id+'.webp')).digest('hex').slice(0,12)
  const cards=read('cards/'+l.id+'.webp')
  if(!['mm','chem'].includes(l.unit)&&!l.quiz)throw Error('Missing in-video question '+l.id)
  const cardRev=createHash('sha256').update(cards).digest('hex').slice(0,12)
  const item={...l,bytes:video.length,rev,cardRev,cardBytes:cards.length,posterBytes:read('posters/'+l.id+'.webp').length,code:l.code.replaceAll('\\n','\n')}
  if(l.quiz){
    const {track,offset,...quiz}=l.quiz
    item.quiz=quiz
  }
  items.push(item)
 }
 if(!items.length||new Set(items.map(l=>l.id)).size!==items.length)throw Error('Invalid catalog')
 const paused=l=>['mm','chem'].includes(l.unit)
 const active=Object.fromEntries(Object.entries(units).filter(([k])=>items.some(l=>!paused(l)&&l.unit===k)))
 const library={lessons:items.filter(l=>!paused(l)),archive:items.filter(paused),units:active,palettes}
 write('.nojekyll','')
 const core=fs.readdirSync(out).filter(f=>/\.(js|html|json|css|webmanifest|svg|png)$/.test(f)&&!['sw.js','library.json','release.json'].includes(f))
 const fonts=Array.from(read('style.css').toString().matchAll(/url\(\.\/(fonts\/[\w-]+\.woff2)\)/g),m=>m[1])
 if(!fonts.length)throw Error('Missing fonts')
 core.push(...new Set(fonts))
 const hash=createHash('sha256')
 for(const f of core.sort())hash.update(read(f))
 hash.update(JSON.stringify(library))
 hash.update(fs.readFileSync(path.join(__dirname,'service-worker.js')))
 const version=hash.digest('hex').slice(0,16)
 write('library.json',JSON.stringify({...library,version})+'\n')
 write('release.json',JSON.stringify({version,count:library.lessons.length})+'\n')
 core.push('library.json')
 if(fs.existsSync(path.join(__dirname,'service-worker.js'))){
   const sw=fs.readFileSync(path.join(__dirname,'service-worker.js'),'utf8')
   write('sw.js',sw.replace('__REV__',version).replace('/*FILES*/[]',JSON.stringify(core)))
 }
 console.log(items.filter(l=>!paused(l)).length+' Videos im Feed / '+items.filter(paused).length+' im Archiv / '+(items.reduce((s,l)=>s+l.bytes,0)/1e6).toFixed(1)+' MB / '+version)
}
build().catch(e=>{console.error(e);process.exitCode=1})
