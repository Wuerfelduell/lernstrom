const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function schachtel({i,u,t,age,intro,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark}){
 grid()
 const v=x=>x*(12-2*x)**2
 if(i<4){
  const fold=ramp(t,17.4,21.5),pan=ramp(t,16.9,21.9)
  const cut=i===0?2:i===1?2+1.5*Math.sin(pi*u):2
  const w=6-cut,ang=pi/2*fold,zoom=34+10*pan,turn=-.51*pan,tilt=1.05*pan
  function P(x,y,z=0){
   const X=x*Math.cos(turn)-y*Math.sin(turn),Y=x*Math.sin(turn)+y*Math.cos(turn)
   return [360+zoom*X,546+34*pan+zoom*(Y*Math.cos(tilt)-z*Math.sin(tilt))]
  }
  function plane(points,col,alpha){pathLine(points.map(p=>P(...p)),col,3,[],true,col+alpha)}
  const side=w+cut*Math.cos(ang),height=cut*Math.sin(ang)
  plane([[-w,-w],[w,-w],[w,w],[-w,w]],a,'3a')
  for(const [x,y] of [[0,-1],[1,0],[0,1],[-1,0]]){
   const f=(u,v,z)=>[x*u-y*v,y*u+x*v,z]
   plane([f(w,-w,0),f(w,w,0),f(side,w,height),f(side,-w,height)],x?b:a,x?'96':'6d')
  }
  if(i<3){
   const shrink=i>0?1:ramp(u,.28,.96)
   for(const x of [-1,1])for(const y of [-1,1]){
    const [X,Y]=P(x*6,y*6),m=x<0?X:X-cut*zoom,n=y<0?Y:Y-cut*zoom
    box(m,n,cut*zoom,cut*zoom,3,d+'10',d+'89',1)
    layer(1-shrink,()=>box(m+20*x*shrink,n+24*y*shrink,cut*zoom,cut*zoom,3,d+'66',d,3))
    if(i>0)math('x',m+cut*zoom/2,n+cut*zoom/2,36,d)
   }
   if(i===2){
    line(...P(-w,.6),...P(w,.6),white,3)
    for(const x of [-w,w])line(...P(x,.3),...P(x,.9),white,3)
    math('12 − 2x',360,518,41,white)
   }else if(i===1) math('x = '+num(cut),360,540,36,d)
  }
  badge(i===0?'12 cm':i===1?'Höhe = x':i===2?'Bodenfläche = (12 − 2x)²':'Bodenfläche × Höhe',360,806,i===1?d:a)
  if(i===3)layer(fold,()=>{math('x',P(-w,w)[0]-28,P(-w,w,cut*.5)[1],42,d)})
 }else{
  const P=x=>[110+82*x,717-v(x)*2.45]
  arrow(85,717,641,717,sub,3,14);arrow(110,746,110,336,sub,3,14)
  text('V',85,353,28,sub);text('x',644,749,26,sub)
  const f=i===4?ramp(u,.02,.85):1
  const p=plot(P,0,6,130,a,6,f,true)
  const x=i===4?6*f:i===5?6-4*ramp(u,.05,.22)+4*ramp(u,.46,.74):2
  const [X,Y]=P(x)
  for(const k of [0,2,6])text(k,110+82*k,755,28,sub)
  if(i>4||x>=2){
   line(...P(2),274,717,sub,2,[7,7])
   line(210,P(2)[1],338,P(2)[1],d,5)
   mark(...P(2),d)
  }
  mark(X,Y,a)
  if(i>4)mark(...P(6),i===5?b:sub)
  badge((x===2||x===0||x===6?'V = ':'V ≈ ')+num(v(x),0)+' cm³',362,811,a,26)
 }
}
function erloes({i,u,t,grid,box,line,plot,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,mark}){
 grid()
 if(i<=2){
  const x=Math.round(100*ramp(t,1,7.3)+50*ramp(t,11.4,14.6)),p=20-.1*x
  pathLine([[100,354],[238,338],[482,338],[620,354]],b,9)
  text('LEINWAND',360,317,19,b,'center','mono')
  for(let n=0;n<200;n++){
   const j=n%20,k=Math.floor(n/20),X=82+26*j+(j>=10?42:0),Y=389+k*28
   const c=n<x?n<100?a:d:'#364361'
   box(X,Y,20,17,5,c);line(X+2,Y+20,X+18,Y+20,c,2)
  }
  badge(x+' Karten',209,713,a,25);badge(num(p)+' € je Karte',509,713,b,23)
  if(i>0)math(num(p*x,1)+' €',360,796,50,i===1?a:d)
 }else{
  const E=x=>x*(20-x/10),P=x=>[101+2.55*x,713-E(x)*.32]
  arrow(81,713,646,713,sub,3,13);arrow(101,730,101,328,sub,3,13)
  text('€',79,344,24,sub)
  for(const n of [0,100,150,200])text(n,P(n)[0],750,25,sub)
  const progress=i===3?ramp(u,0,.92):1
  plot(P,0,200,125,a,6,progress,true)
  const x=i===3?200*progress:i===4?200-100*ramp(u,0,.78):100
  const [X,Y]=P(x)
  if(i>=4){
   const slope=(20-.2*x)*-.32/2.55
   const k=Math.min(115,639-X)
   line(X-110,Y-slope*110,X+k,Y+slope*k,b,5)
  }
  if(i===5){line(X,Y,X,713,a,2,[8,7]);line(X,Y,101,Y,a,2,[8,7]);badge('1 000 €',X,335,d)}
  mark(X,Y,d)
  badge(i===4?'Steigung = '+num(20-.2*x):num(x,0)+' Karten verkauft',360,807,b)
 }
}
module.exports={schachtel,erloes}
