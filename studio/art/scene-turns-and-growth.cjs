const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
function symmetrie(p){
 const {a,b,d,white,sub,ink,grid,math,plot,axis,mark,line,arrow,text,layer,i,u,t}=p
 const even=i<3,odd=i===3||i===4
 const f=x=>even?x*x+1:odd?x**3-x:x*x+x
 const ox=354,oy=even?652:odd?535:638,xs=150,ys=even?78:odd?98:67
 const P=(x,y)=>[ox+xs*x,oy-ys*y]
 for(let x=-1.5;x<=1.5;x+=.5)line(...P(x,(oy-705)/ys),...P(x,(oy-318)/ys),'#deeffd1c',1)
 for(let y=-2;y<=4;y++)if(P(0,y)[1]<706&&P(0,y)[1]>311)line(...P(-1.75,y),...P(1.75,y),'#deeffd1c',1)
 arrow(...P(-1.85,0),...P(1.85,0),sub,2,14)
 arrow(ox,720,ox,299,even?a:sub,even?3:2,15)
 math('x',625,oy+28,28,sub);math('y',328,312,28,sub)
 const span=odd?1.46:1.67
 const z=ramp(u,.02,.8)
 const rot=odd||i===5&&u>.54
 plot(x=>P(x,f(x)),0,span,100,a,7)
 plot(x=>P(x,f(x)),-span,0,100,sub,5)
 const tr=i===5?ramp((u+.013)% .54,0,.4):z
 const transform=x=>{
  const [X,Y]=P(x,f(x)),v=pi*tr
  return rot?[ox+(X-ox)*Math.cos(v)-(Y-oy)*Math.sin(v),oy+(Y-oy)*Math.cos(v)+(X-ox)*Math.sin(v)]:P(x*Math.cos(v),f(x))
 }
 p.clip(55,282,609,465,()=>{
  plot(transform,0,span,115,b,5)
  const k=odd?1.39:1.25
  const p1=P(k,f(k)),p2=P(-k,f(-k))
  line(...p1,...p2,d,2,[7,7])
  mark(...p1,a);mark(...p2,d);mark(...transform(k),b,7)
 })
 if(rot)mark(ox,oy,d,5)
 const pairs=['Spiegelprobe','f(1) = f(−1) = 2','Achsensymmetrie','g(−x) = −x³ + x','Punktsymmetrie','h(1) = 2    h(−1) = 0']
 math(pairs[i],360,796,38,white)
}
function arcsin(p){
 const {a,b,d,ink,sub,white,arc,line,mark,arrow,math,layer,grid,pathLine,i,u,t}=p
 const x=355,y=539,r=192,theta=pi/6,other=pi-theta,m=r*Math.cos(theta)
 const P=z=>[x+r*Math.cos(z),y-r*Math.sin(z)]
 const z=ramp(u,.04,.89)
 grid()
 arrow(86,y,633,y,sub,2,14);arrow(x,752,x,305,sub,2,14)
 arc(x,y,r,0,tau,'#677793',4)
 arc(x,y,r,-pi/2,pi/2,i>=2&&i<=3?a:'#c2d5f8',6)
 const h=i===0?z*.5:.5
 line(103,y-r*h,598,y-r*h,d,3,[7,7])
 math('½',617,y-r*h,39,d)
 const right=i===0?Math.asin(h):i===5?theta+tau*z:theta
 const left=i===0?pi-right:i===5?other+tau*z:other
 if(i===2){
  const point=P(-pi*.47+z*.94*pi)
  line(x,point[1],...point,white,2,[5,6])
  mark(...point,white)
  arrow(x,y,...point,white,3,13)
 }
 if(i!==2){
  arrow(x,y,...P(right),a,6,16)
  arc(x,y,70,0,-right,a,4,true)
 }
 mark(...P(right),a)
 if(i===1||i>=4){
  if(i===4)line(...P(theta),x+m*Math.cos(pi*z),y-r*.5,b,5)
  layer(i===1?z:i===4?ramp(u,.46,.88):1,()=>{
   arrow(x,y,...P(left),b,5,14);arc(x,y,43,0,-left,b,4,true)
  })
 }
 layer(i===3?.16:1,()=>mark(...P(left),b))
 if(i>0&&i!==5){
  if(i!==2)math('30°',544,391,37,a)
  if(i===1||i===4)math('150°',156,391,37,b)
  if(i===2){math('90°',426,337,32,a);math('−90°',435,738,32,a)}
 }
 const tag=['Höhe = 1/2','Gleiche Höhe','Rechter Halbkreis','Hauptwert','Zweite Lösung','+ 360°     k ∈ ℤ'][i]
 math(tag,360,802,37,white)
}
function halbwert(p){
 const {a,b,d,white,sub,ink,grid,mark,dot,arc,line,math,plot,box,text,radial,layer,i,u,t}=p
 const z=ramp(u,.03,.87)
 const times=[0,6*z,6+3*z,9*z,12*z,12+9*z]
 const time=times[i],val=64*Math.pow(.5,time/3),r=Math.sqrt(val/64)
 const nums=[64,32,16,8]
 grid()
 const x=356,y=438
 radial(x,y,165*r+32,a+'80')
 arc(x,y,90,-pi*.5,-pi*.5+tau,'#30495e',4)
 arc(x,y,90,-pi*.5,-pi*.5+tau*val/64,a,7)
 dot(x,y,70*r,a,true)
 math('t = '+num(time,1),127,419,32,sub)
 text('Minuten',127,458,22,sub)
 math('H = '+num(val,2),572,435,35,white,171)
 if(i<=3){
  for(let k=0;k<4;k++){
   const X=113+k*163
   const age=i===0?k?0:1:ramp(time,3*k-.74,3*k)
   layer(.16+.84*age,()=>{
    if(k)line(X-118,663,X-44,663,sub,2,[7,6])
    dot(X,663,40*Math.pow(.5,k*.5),k===3?d:b,true)
    math(String(nums[k]),X,593,39,white)
    math(k*3+' min',X,758,30,k===3?d:sub)
   })
  }
 }else{
  const P=x=>[104+x*24,779-189*Math.pow(.5,x/3)]
  line(104,568,104,780,sub,2);line(104,779,629,779,sub,2)
  plot(P,0,21,130,'#778ea2',3)
  plot(P,0,time,116,b,6)
  for(let j=0;j<=6;j++){const v=P(j*3);math(String(j*3),v[0],812,25,sub);dot(...v,4,white)}
  mark(...P(time),a)
 }
}
function potenz(p){
 const {a,b,d,white,sub,math,grid,mark,arrow,arc,line,plot,layer,i,u,t}=p
 const x=348,y=531,R=199
 const point=(theta,r=R)=>[x+Math.cos(theta)*r,y-Math.sin(theta)*r]
 const z=ramp(u,.04,.86)
 grid()
 arrow(90,y,624,y,sub,2,13);arrow(x,754,x,289,sub,2,13)
 math('Re',606,564,26,sub);math('Im',312,302,26,sub)
 if(i<2){
  const H=R/Math.SQRT2
  arrow(x,y,x+H,y,d,5,14,i?1:ramp(u,.03,.29))
  arrow(x+H,y,x+H,y-H,d,5,14,i?1:ramp(u,.24,.52))
  arrow(x,y,x+H,y-H,a,7,18,i?1:ramp(u,.51,.95))
  math('1',x+H*.5,y+31,31,d);math('1',x+H+29,y-H*.5,31,d)
  math('1 + i',x+H+44,y-H-41,42,white)
  if(i===1){arc(x,y,67,0,-pi/4*z,a,5,true);math('45°',x+106,y-25,27,a)}
 }else if(i===2||i===3){
  const n=1+z*5
  plot(k=>point(k*pi/4,Math.pow(Math.SQRT2,k)*R/8),1,n,105,b,4)
  for(let k=1;k<=n;k++){
   const r=Math.pow(Math.SQRT2,k)*R/8
   line(x,y,...point(k*pi/4,r),sub,2,[4,6]);mark(...point(k*pi/4,r),b,5)
  }
  arrow(x,y,...point(n*pi/4,Math.pow(Math.SQRT2,n)*R/8),a,6,16)
  math(i===2?'r⁶':'2 · 2 · 2',518,360,39,a)
 }else{
  arc(x,y,R,0,tau,'#828fbd60',3)
  const theta=pi*1.5*(i===4?z:1)
  arc(x,y,R,0,-theta,b,7,true)
  for(let k=1;k<=6;k++)dotOn(k)
  function dotOn(k){const pt=point(k*pi/4);p.dot(...pt,6,k*pi/4<=theta?white:sub)}
  arrow(x,y,...point(theta),a,7,20);mark(...point(theta),a)
  math(i===4?num(theta*180/pi,0)+'°':'−8i',496,682,36,white)
 }
 math(['Re = 1     Im = 1','r² = 1² + 1²','r → r⁶     φ → 6φ','r⁶ = 8','6 · 45°','Re = 0     Im = −8'][i],360,803,35,white)
}
function reihe(p){
 const {a,b,d,white,sub,ink,grid,line,mark,math,arrow,plot,layer,box,text,i,u,t}=p
 const z=ramp(u,.08,.91)
 const P=(x,y)=>[272+150*x,689-33*y]
 const f=x=>1+x+x*x/2+x**3/6
 grid()
 arrow(75,689,651,689,sub,2,14);arrow(272,730,272,312,sub,2,14)
 math('x',645,718,29,sub)
 for(let x of [-1,0,1,2])math(String(x),P(x,0)[0],719,25,sub)
 for(let y of [5,10])math(String(y),237,P(0,y)[1],25,sub)
 plot(x=>P(x,Math.exp(x)),-1.2,2.38,154,a,7,i===0?ramp(u,.01,.58):1)
 math('eˣ',557,345,42,a)
 const x=i===5?.5:lerp(-1.2,2.38,z)
 if(i){
  plot(x=>P(x,f(x)),-1.2,2.38,122,b,6,i===1?z:1)
  math('P₃',626,490,37,b)
  if(i!==5){
   line(...P(x,0),...P(x,Math.exp(x)),sub,2,[4,7])
   mark(...P(x,Math.exp(x)),a,7)
   mark(...P(x,f(x)),b,6)
  }
 }
 if(i===5){
  line(...P(.5,0),...P(.5,Math.exp(.5)),d,4)
  mark(...P(.5,Math.exp(.5)),d)
  box(72,310,368,148,19,ink,a+'66')
  math('exp(0,5) ≈ 1,64872',256,353,34,a,342)
  math('P₃(0,5) ≈ 1,64583',256,413,34,b,351)
  const v=1+1.35*z
  line(...P(v,f(v)),...P(v,Math.exp(v)),d,4)
  mark(...P(v,Math.exp(v)),a,6);mark(...P(v,f(v)),b,6)
 }
 const titles=['Entwicklung bei x = 0','Variable   ·   Stelle   ·   Ordnung','Restordnung 4','Normal entfernt O(x⁴)','Kurve und Polynom','Differenz bei 0,5 ≈ 0,00289']
 math(titles[i],360,805,33,white)
}
module.exports={symmetrie,arcsin,halbwert,potenz,reihe}
