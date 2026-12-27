const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function moment({i,t,u,a,b,d,sub,ink,white,grid,text,math,plot,badge,layer,arrow,line,box,arc,dot,mark,pathLine}){
 grid()
 const O=[133,641],R=[342,641],F=[558,371]
 // The coloured rod and force components use different physical scales.
 box(130,628,212,26,10,'#46617d',sub,2)
 dot(...O,28,ink);arc(...O,26,0,tau,d,3);dot(...O,9,d)
 arrow(164,690,342,690,a,5,16,ramp(t,.1,2))
 math('3 m',251,742,34,a)
 if(i===2)line(83,641,639,641,b,2,[9,8])
 arrow(...R,...F,white,6,19,ramp(t,2.1,4.7))
 if(i===0)math('F',582,359,43,white)
 if(i>=1){
   line(R[0],F[1],F[0],F[1],sub,2,[6,9]);line(F[0],F[1],F[0],R[1],sub,2,[6,9])
   layer(i>=3?.45:1,()=>{
     arrow(...R,F[0],R[1],b,7,18,ramp(t,5.7,7.1))
     math('4 N',478,688,36,b)
   })
   arrow(...R,R[0],F[1],a,7,18,ramp(t,7.6,10.4))
   math('5 N',274,470,36,a)
 }
 mark(...R,white,7)
 if(i>=3){
   const f=ramp(t,17.4,20),alpha=-1.24*f
   arc(...O,154,-.13,Math.min(-.14,alpha),d,5,true)
   const point=x=>[O[0]+154*Math.cos(x),O[1]+154*Math.sin(x)]
   if(f>.3)arrow(...point(alpha+.12),...point(alpha),d,5,14)
 }
 if(i>=4){
   const sign=i===4?1:-1
   const c=sign>0?d:b
   dot(169,382,43,ink);arc(169,382,39,0,tau,c,5)
   if(sign>0)dot(169,382,12,c,true)
   else for(const z of [-1,1])line(149,382-20*z,189,382+20*z,c,6)
   badge(i===4?'r × F   heraus':'F × r   hinein',360,808,c)
 }
 if(i===2)badge('4 N   →   kein Moment',360,808,b)
}
function winkel({i,t,u,a,b,d,sub,ink,white,grid,text,math,badge,layer,arrow,line,axis,ark,arc,dot,mark,pathLine}){
 const P=axis(289,599,144,144,1.52,1.51,['',''])
 const O=P(0,0),A=P(2,0),B=P(-1,1)
 line(...P(1.52,0),632,599,sub,1.5)
 arrow(...O,...A,a,7,20,ramp(t,.08,1.7))
 arrow(...O,...B,b,7,20,ramp(t,1.63,3.8))
 math('a',580,638,40,a);math('b',130,417,40,b)
 const f=ramp(t,3.8,5.3)
 if(f>.01){
  arc(...O,102,0,-.75*pi*f,d,5,true)
  math(i>=5?'135°':'φ',349,468,40,d)
 }
 if(i===1){
  line(...P(-1,1),...P(-1,0),b,3,[8,7])
  line(...P(-1,1),...P(0,1),b,3,[8,7])
  text('−1',213,634,31,b)
  text('1',115,532,31,b)
 }
 if(i===2)badge('90° < φ < 180°',368,347,d,26)
 if(i===3){badge('√2',163,531,b);badge('2',478,633,a)}
 if(i===4)badge('−1 / √2 ≈ −0,707',369,742,d,28)
 if(i===5)badge('180° − 45° = 135°',369,742,d,26)
 mark(...O,a)
}
function parallel({i,u,t,a,b,d,sub,ink,white,grid,text,math,badge,layer,arrow,line,arc,dot,mark,pathLine,clip,plot}){
 grid()
 const P=(x,y)=>[275+81*x,690-81*y],E=(v,n)=>P(.6*n+.8*v,.8*n-.6*v)
 const O=P(0,0)
 clip(64,313,591,481,()=>{
  arrow(80,O[1],639,O[1],sub,2,13);arrow(O[0],786,O[0],335,sub,2,13)
  if(i>=1)pathLine([E(-6,1),E(6,1),E(6,3),E(-6,3)],a,0,[],true,a+'0c')
  plot(x=>E(x,1),-5,6,60,a,6,ramp(t,.04,3.8))
  if(i>=1)plot(x=>E(x,3),-5,5,60,b,6,ramp(t,5.9,8.2))
  if(i>=3){
    line(...O,...E(0,4.3),d,2,[6,9])
    const f=ramp(t,17.2,21.5)
    arrow(...E(0,1),...E(0,3),d,6,21,f)
    pathLine([E(.31,1),E(.31,1.31),E(0,1.31)],d,3)
    mark(...E(0,1),a)
    mark(...E(0,1+2*f),b)
  }
 })
 text('x',633,721,24,sub);text('y',246,350,24,sub)
 badge('E₁',146,580,a)
 if(i>=1)badge('E₂',584,503,b)
 if(i===5)badge('d = 2',442,603,d)
 if(i===4)badge('n / ∥n∥ = (0,6 ∣ 0,8 ∣ 0)',360,813,d)
 else badge('DRAUFSICHT   ·   xy',360,813,sub,20)
}
function punktlinie({i,u,t,a,b,d,sub,ink,white,grid,text,math,badge,layer,arrow,line,arc,dot,mark,pathLine,clip,plot}){
 const P=(x,y)=>[151+85*x,746-85*y]
 for(let j=0;j<=5;j++){
   line(...P(0,j),...P(5.1,j),sub+'48',1.2)
   line(...P(j,0),...P(j,5.1),sub+'48',1.2)
   if(j)text(j,P(j,0)[0],776,22,sub)
   if(j)text(j,121,P(0,j)[1],22,sub)
 }
 arrow(...P(-.35,0),...P(5.45,0),sub,2,12)
 arrow(...P(0,-.3),...P(0,5.25),sub,2,12)
 line(...P(-.17,-.17),...P(4.96,4.96),a,28)
 line(...P(-.17,-.17),...P(4.96,4.96),ink,2,[10,10])
 const v=1+3.06*ramp(t,4.8,11)-1.56*ramp(t,11.8,15.2)
 const Q=P(v,v),A=P(4,1)
 arrow(...Q,...A,b,6,17)
 mark(...Q,a,10);mark(...A,b,10)
 math('P',A[0]+32,A[1]+15,36,b)
 math('Q',Q[0]-39,Q[1]-10,38,a)
 if(i===1)badge('t = '+num(v,2),252,359,a)
 if(i>=2&&t>15.1){
  const k=.23
  pathLine([P(v+k,v+k),P(v+2*k,v),P(v+k,v-k)],white,3)
 }
 if(i===3)arrow(...P(2.5,2.5),...P(3.5,3.5),d,6,16,ramp(u,.02,.72))
 if(i===4)pathLine([P(0,2.5),Q,P(2.5,0)],d,2,[6,8])
 if(i===5)badge('d ≈ 2,12',526,557,b)
}
module.exports={moment,winkel,parallel,punktlinie}
