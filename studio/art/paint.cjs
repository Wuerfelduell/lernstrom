/* Drawing primitives shared by the independent, time-based film scenes.
   Stage coordinates are expressed in a 720 × 1280 portrait frame. */
const path = require('node:path')
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas')
const { palettes, units } = require('../catalog.cjs')
for (const [file, name] of [['manrope','Manrope'],['space-grotesk','Grotesk'],['ibm-plex-mono','Plex']])
  GlobalFonts.registerFromPath(path.resolve(__dirname, '../../docs/fonts', file+'.woff2'), name)
const tau = Math.PI * 2, pi = Math.PI
const sat = x => Math.max(0, Math.min(1, x))
const lerp = (a,b,u) => a+(b-a)*u
const smooth = u => sat(u)**2*(3-2*sat(u))
const ease = u => 1-(1-sat(u))**3
const ramp = (t,a,b) => smooth((t-a)/(b-a))
const num = (x,k=1) => Number(x.toFixed(k)).toLocaleString('de-DE',{maximumFractionDigits:k}).replace('-','−')
const white='#fbfbff', sub='#b8c5dd', ink='#080e1a', lineCol='#daeaff26'
const fontFaces={display:'Grotesk',body:'Manrope',mono:'Plex',math:'Cambria Math, Cambria, Segoe UI Symbol',label:'Manrope'}
function tools(c,lesson){
  const [a,b,d,g1,g2] = palettes[units[lesson.unit][2]]
  function layer(alpha,fn) {
    if(alpha<=0) return
    c.save(); c.globalAlpha *= sat(alpha); fn(); c.restore()
  }
  function at(x,y,fn,rotation=0,scale=1){
    c.save();c.translate(x,y);c.rotate(rotation);c.scale(scale,scale);fn();c.restore()
  }
  function pathLine(points,color=white,width=3,dash=[],closed=false,fill=null){
    if (!points.length) return
    c.save(); c.beginPath();c.setLineDash(dash);c.lineJoin='round';c.lineCap='round'
    c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i])
    if(closed)c.closePath()
    if(fill){c.fillStyle=fill;c.fill()}
    if(width>0){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
    c.restore()
  }
  const line=(x,y,X,Y,color,width,dash)=>pathLine([[x,y],[X,Y]],color,width,dash)
  function box(x,y,w,h,r=14,fill=ink,stroke=null,sw=2){
    c.save();c.beginPath();c.roundRect(x,y,w,h,Math.min(r,Math.abs(w)/2,Math.abs(h)/2))
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.lineWidth=sw;c.strokeStyle=stroke;c.stroke()}c.restore()
  }
  function arc(x,y,r,start=0,end=tau,color=white,width=3,ccw=false,dash=[]){
    if(r<=0)return
    c.save();c.beginPath();c.setLineDash(dash);c.arc(x,y,r,start,end,ccw)
    c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();c.restore()
  }
  function dot(x,y,r=8,color=a,glow=false){
    if(r<=0)return
    c.save()
    if(glow){c.shadowBlur=22;c.shadowColor=color}
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();c.restore()
  }
  function mark(x,y,color=a,r=8){dot(x,y,r+5,ink);dot(x,y,r,color,true);dot(x,y,2.5,white)}
  function arrow(x,y,X,Y,color=a,width=6,size=17,progress=1){
    let cx=lerp(x,X,sat(progress)),cy=lerp(y,Y,sat(progress)),ang=Math.atan2(cy-y,cx-x)
    let len=Math.hypot(cx-x,cy-y)
    if(len<2)return
    size=Math.min(size,len*.55)
    line(x,y,cx-Math.cos(ang)*size*.6,cy-Math.sin(ang)*size*.6,color,width)
    at(cx,cy,()=>pathLine([[0,0],[-size*1.25,-size*.57],[-size*.98,0],[-size*1.25,size*.57]],color,2,[],true,color),ang)
  }
  function setFont(size,face='body',weight=600){
    c.font=weight+' '+size+'px '+(fontFaces[face]||face)+', Segoe UI Symbol, Arial'
  }
  function width(s,size,face,weight){setFont(size,face,weight);return c.measureText(s).width}
  function text(s,x,y,size=32,color=white,align='center',face='body',weight=600,max=635){
    c.save();s=String(s)
    setFont(size,face,weight)
    const w=c.measureText(s).width
    if(w>max){size*=max/w;setFont(size,face,weight)}
    c.textAlign=align;c.textBaseline='middle';c.fillStyle=color
    c.fillText(s,x,y);c.restore()
    return size
  }
  const math=(s,x,y,size=43,color=white,max=570)=>text(s,x,y,size,color,'center','math',400,max)
  function badge(s,x,y,color=a,size=24){
    const w=Math.min(600,width(s,size,'mono',500)+32)
    box(x-w/2,y-23,w,46,16,'#0f1629ed',color+'65',1.5)
    text(s,x,y,size,color,'center','mono',500,w-14)
  }
  function plot(fn,t0,t1,steps,col=a,sw=5,frac=1,glow=false){
    let pts=[]
    for(let i=0;i<=steps;i++)pts.push(fn(lerp(t0,t1,i/steps*sat(frac))))
    if(glow) {c.save(); c.shadowColor=col+'80';c.shadowBlur=17;pathLine(pts,col,sw);c.restore()}
    else pathLine(pts,col,sw)
    return pts.at(-1)
  }
  function axis(x,y,xs,ys,rx,ry,labels=['x','y']){
    const P=(u,v)=>[x+xs*u,y-ys*v]
    for(let j=Math.ceil(-rx);j<=rx;j++)line(...P(j,-ry),...P(j,ry),lineCol,1)
    for(let j=Math.ceil(-ry);j<=ry;j++)line(...P(-rx,j),...P(rx,j),lineCol,1)
    arrow(...P(-rx,0),...P(rx+.14,0),'#92a7c7',2.2,12)
    arrow(...P(0,-ry),...P(0,ry+.14),'#92a7c7',2.2,12)
    text(labels[0],x+xs*rx,y+29,22,sub,'right','mono')
    text(labels[1],x-15,y-ys*ry+5,22,sub,'right','mono')
    return P
  }
  function grid(x1=69,y1=315,x2=650,y2=822,step=48){
    for(let x=x1;x<=x2;x+=step)for(let y=y1;y<=y2;y+=step)dot(x,y,1.9,'#b3cde044')
  }
  function clip(x,y,w,h,fn){
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn();c.restore()
  }
  function radial(x,y,r,from,to='#00000000'){
    let gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,from);gr.addColorStop(1,to)
    c.fillStyle=gr;c.fillRect(x-r,y-r,2*r,2*r)
  }
  return {c,lesson,a,b,d,g1,g2,white,sub,ink,lineCol,layer,at,pathLine,line,box,arc,dot,mark,arrow,width,text,math,badge,plot,axis,grid,clip,radial}
}
module.exports={tools,tau,pi,sat,lerp,smooth,ease,ramp,num,createCanvas}
