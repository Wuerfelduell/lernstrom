const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function dose({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,at,c}){
 grid()
 const cyl=(x,y,r,h,scale)=>{
  const R=r*scale,H=h*scale
  const rim=(v,alpha)=>[x+R*Math.cos(alpha),y+R*.28*Math.sin(alpha)+H*v]
  const top=Array.from({length:61},(_,j)=>rim(-.5,j*tau/60))
  const lower=Array.from({length:31},(_,j)=>rim(.5,pi*j/30))
  const body=c.createLinearGradient(x-R,0,x+R,0)
  ;['#263243','#597179','#304457','#17283f'].forEach((col,j)=>body.addColorStop([0,.27,.68,1][j],col))
  pathLine([rim(-.5,0),...lower,rim(-.5,pi)],b,3,[],true,body)
  pathLine(top,a,3,[],true,'#4e4b45')
  line(x-R,y-H/2,x-R,y+H/2,b,3)
  line(x+R,y-H/2,x+R,y+H/2,b,3)
  return [R,H]
 }
 if(i===0){
   const r=2.15+.4*ramp(u,.12,.87),s=4.5-.55*ramp(u,.12,.87)
   cyl(190,551,r,54/r**2,32);cyl(489,551,s,54/s**2,32)
   badge('Gleiches Volumen',360,809,a)
 }else if(i===1){
   const f=ramp(u,.05,.79),R=79
   for(const z of [-1,1]){
    const y=554+z*168
    at(353,y,()=>{c.scale(1,.32+.68*f);pathLine(Array.from({length:61},(_,j)=>[R*Math.cos(j*tau/60),R*Math.sin(j*tau/60)]),a,3,[],true,a+'42')})
    math('πr²',353,y,35,a)
   }
   const w=2*R*lerp(1,pi,f)
   box(353-w/2,475,w,158,4,b+'38',b,3)
   math('2πrh',353,550,48,b)
   if(f>.97)text('h',627,555,28,b)
 }else if(i===2||i===6){
   const rad=i===2?2.45+1.6*ramp(u,.06,.93):3,H=54/rad**2
   const [r,h]=cyl(338,557,rad,H,41)
   arrow(338,557-h/2,338+r,557-h/2,a,4,13)
   math('r',334+r/2,528-h/2,36,a)
   line(365+r,557-h/2,365+r,557+h/2,d,3)
   for(const s of [-1,1])line(354+r,557+s*h/2,376+r,557+s*h/2,d,3)
   math('h',398+r,557,37,d)
   badge('r ≈ '+num(rad,2)+' cm',217,805,a,22);badge('h ≈ '+num(H,2)+' cm',503,805,d,22)
 }else{
   const A=r=>2*r*r+108/r,P=r=>[91+83*r,713-5.7*(A(r)-49)]
   arrow(82,713,646,713,sub,2,12);arrow(91,755,91,326,sub,2,12)
   math('r',641,748,29,sub);math('A',65,345,29,sub)
   plot(P,1.02,6.45,150,a,6,i===3?ramp(u,.01,.75):1,true)
   const r=i===3?1.02+5.43*ramp(u,.01,.75):i===4?6.45-3.45*ramp(u,.01,.98):3
   const [X,Y]=P(r),m=-5.7/83*(4*r-108/r**2)
   if(i>=4){
     const n=Math.min(89,652-X)
     line(X-89,Y-89*m,X+n,Y+n*m,b,5)
   }
   mark(X,Y,d,9)
   badge('r = '+num(r,2)+' cm',352,789,a)
   if(i===5)badge('Minimum',353,584,d)
 }
}
function tempo({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark}){
 const P=(x,y)=>[101+x*55,784-y*55],point=t=>P(3*t,t*t)
 for(let j=0;j<=9;j++){
  line(...P(j,0),...P(j,8.5),sub+'35',1.5)
  if(j<9)line(...P(0,j),...P(9.4,j),sub+'35',1.5)
 }
 arrow(...P(0,0),...P(9.65,0),sub,2,12);arrow(...P(0,0),...P(0,8.65),sub,2,12)
 plot(point,0,2.88,110,a,6,1,true)
 const z=i===0?2*ramp(u,.03,.95):i===2?1+ramp(u,0,.96):2
 const [x,y]=point(z)
 if(i===1){
   pathLine([P(0,4),P(6,4),P(6,0)],d,3,[8,7])
   text('4',69,P(0,4)[1],30,d);text('6',P(6,0)[0],821,30,d)
   arrow(...P(0,0),x,y,b,5,14)
 }
 if(i>=2){
   const q=P(3*z+3,z*z+2*z)
   if(i>=3){
     pathLine([[x,y],[q[0],y],q],d,4)
     pathLine([[q[0]-18,y],[q[0]-18,y-18],[q[0],y-18]],d,2)
     math('3',x+80,y+31,34,d);math('4',q[0]+28,y-105,34,d)
   }
   arrow(x,y,...q,b,6,17,i===2?ramp(u,.02,.57):1)
   if(i===5)badge('5',468,410,b,31)
 }
 mark(x,y,a)
 badge('t = '+num(z,2)+' s',248,367,a)
}
function polar({i,t,u,a,b,d,sub,ink,white,grid,text,math,badge,layer,arrow,line,arc,dot,mark,pathLine,axis,plot}){
 grid()
 const O=[360,572],P=(angle,r=191)=>[O[0]+Math.cos(angle)*r,O[1]-Math.sin(angle)*r]
 arrow(94,572,630,572,sub,2,13);arrow(360,780,360,333,sub,2,13)
 text('Re',617,608,24,sub);text('Im',316,354,24,sub)
 if(i<2){
   const h=ramp(t,.1,3)
   arrow(...O,...P(pi/2),b,7,17,h)
   mark(...P(pi/2,191*h),b);math('8i',408,378,43,b)
   if(i===1){arc(...O,82,0,-pi/2,d,4,true);math('90°',455,476,34,d)}
 }else{
   arc(...O,191,0,tau,a,3,false,[7,7])
   if(i===2){arrow(...O,...P(0),d,5,14);math('2',453,535,38,d);badge('Lösungskreis',360,816,a)}
   else if(i===3){
     const alpha=pi/2+tau*ramp(u,.08,.91)
     plot(x=>P(x,94+10*x),0,alpha,140,b,5)
     arrow(...O,...P(alpha),d,5,16);mark(...P(alpha),d)
     badge('90° + 360° = 450°',360,818,d)
   }else{
     const angles=[pi/6,5*pi/6,pi*1.5],colors=[a,b,d]
     if(i===5)pathLine(angles.map(k=>P(k)),a,4,[],true,a+'20')
     for(const [j,angle] of angles.entries()){
       const v=ramp(t,22.75+j*1.72,24+j*1.72)
       layer(v,()=>{
         arrow(...O,...P(angle),colors[j],5,14)
         mark(...P(angle),colors[j])
         const [x,y]=P(angle,242)
         math([30,150,270][j]+'°',x,y,35,colors[j])
       })
     }
     if(i===5)math('−2i',446,754,35,d)
   }
 }
}
module.exports={dose,tempo,polar}
