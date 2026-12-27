// Sample each drawing function at different phases. A misplaced argument can
// change a font size by a factor of ten without triggering a canvas error.
const {tools,createCanvas}=require('../studio/art/paint.cjs')
const {animations,makeFrame}=require('../studio/art/compose.cjs')
const {lessons}=require('../studio/catalog.cjs')
const ids=process.argv.slice(2)
let calls=0,frames=0,n=0
const warnings=new Set()
for(const l of lessons){
 if(ids.length&&!ids.includes(l.id))continue
 n++
 const ctx=createCanvas(720,1280).getContext('2d')
 const p=tools(ctx,l)
 const render=makeFrame(l,.25)
 let scene
 for(let k of ['math','text','badge']){
   const fn=p[k]
   p[k]=function(label,x,y,...a){
     const key=l.id+'/'+scene+' '+k+' "'+label+'"'
     const font=a[k==='badge'?1:0]
     const color=a[k==='badge'?0:1]
     if(!Number.isFinite(x)||!Number.isFinite(y)||font!==undefined&&(!Number.isFinite(font)||font<1||font>175)
       ||color!==undefined&&typeof color!=='string')throw Error(key+' '+[x,y,...a].join(' '))
     const px=fn(label,x,y,...a)
     const m=ctx.getTransform()
     const X=m.a*x+m.c*y+m.e,Y=m.b*x+m.d*y+m.f
     if(X<5||X>715||Y<228||Y>882||px<15)warnings.add(key)
     calls++
     return px
   }
 }
 l.scenes.forEach((s,i)=>{
   scene=i+1
   const dur=s.end-s.start+.5
   for(const u of [.001,.24,.52,.79,.97]){
    const age=u*dur,t=age+s.start-.23
    ctx.save()
    try{animations[l.id]({...p,t,i,u,age,dur,intro:Math.min(1,age/.52),s})}finally{ctx.restore()}
    frames++
   }
   render(s.start+.94*(s.end-s.start))
 })
 if(l.quiz){render(l.quiz.start+.2);render(l.quiz.start+l.quiz.reveal+.4)}
}
if(!n||!calls||ids.length&&n!==ids.length)throw Error('Missing art or unknown ID')
console.log({clips:n,frames,labels:calls})
if(warnings.size)console.log('Inspect small or peripheral text:',warnings.size,[...warnings].slice(0,30))
