const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
function integral(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,i,u,t}=p
 const z=ramp(u,.02,.78)
 const x=139,y=551,h=43,w=88,time=i===0?3*z:i===1?3:i===2?3+2*z:5
 const P=(u,v)=>[x+w*u,y-h*v]
 const back=i===5?lerp(-2,2,ramp(u,.02,.5)):-2
 grid()
 const off=3*Math.min(3,time),distance=2*Math.max(0,time-3)
 const track=n=>[137+49*n,334]
 line(...track(0),...track(9),sub,2)
 line(...track(0),...track(off),a,6)
 if(time>3)line(track(9)[0],346,track(9-distance)[0],346,b,6)
 for(let k of [0,5,9])math(k+' m',track(k)[0],294,27,sub)
 mark(...track(off-distance),d)
 arrow(...P(-.35,0),...P(5.5,0),sub,2,11);arrow(...P(0,-2.4),...P(0,3.8),sub,2,11)
 math('t',641,577,27,sub);math(i===5?'∣v∣':'v',101,390,29,sub)
 if(i===1||i>=3)box(x,y-3*h,w*3,3*h,0,a+'3e')
 if(i>=3)box(x+3*w,y-Math.max(0,back)*h,2*w,Math.abs(back)*h,0,b+'42')
 line(...P(0,3),...P(Math.min(3,time),3),a,6)
 if(time>3){line(...P(3,3),...P(3,back),sub,2,[7,7]);line(...P(3,back),...P(time,back),b,6)}
 for(let k of [0,3,5])math(k,P(k,0)[0],696,28,sub)
 math('3',94,P(0,3)[1],29,a)
 if(i>1)math(num(back,0),94,P(0,back)[1],29,b)
 if(i>=1)math('9',P(1.5,0)[0],488,45,a)
 if(i>=3&&Math.abs(back)>1.99)math(back>0?'4':'−4',P(4,0)[0],P(4,back/2)[1],35,b)
 math(['Drei Sekunden nach rechts','Fläche = 3 · 3','Zwei Sekunden zurück','Unter der Achse','Ende bei 5 m','Insgesamt 13 m'][i],360,796,35,white)
}
function stamm(p){
 const {a,b,d,white,sub,ink,grid,math,line,arrow,plot,mark,layer,text,i,u,t}=p
 const z=ramp(u,.07,.87),P=(x,y)=>[350+x*96,665-35*y]
 const c=i<2?0:i===2?3*z:i===3?lerp(-2,3,z):3
 grid()
 arrow(...P(-3,0),...P(3,0),sub,2,11);arrow(...P(0,-2.35),...P(0,10.3),sub,2,11)
 math('x',643,696,28,sub)
 if(i===0){line(...P(-1, -2),...P(2.7,5.4),a,5);math('f(x)',557,407,34,a)}
 if(i>=1){
  if(i>=2)plot(x=>P(x,x*x),-2.68,2.68,135,sub,3)
  if(i===3)for(let k=-2;k<5;k++)plot(x=>P(x,x*x+k),-2.42,2.42,100,b+'62',2)
  plot(x=>P(x,x*x+c),-2.56,2.56,154,b,7,i===1?ramp(u,.01,.77):1)
  let v=i>3?2:i===1?lerp(-2.28,2.3,z):1.6
  if(i>=2&&i<4){
   line(...P(v-.61,v*v-1.22*v),...P(v+.61,v*v+1.22*v),a,4)
   mark(...P(v,v*v),a)
  }
  if(i>=4){
   line(...P(v,0),...P(v,7),d,2,[6,7])
   line(...P(0,7),...P(v,7),d,2,[6,7])
   math('2',P(v,0)[0],705,28,d);math('7',319,P(0,7)[1],28,d)
   math('(2, 7)',481,349,33,d)
  }
  if(i<4)line(...P(v-.61,v*v+c-1.22*v),...P(v+.61,v*v+c+1.22*v),white,4)
  mark(...P(v,v*v+c),white)
 }
 math(['Steigung  2x','F′(x) = 2x','Gleiche Steigung','C = '+num(c,2),'F(2) = 7','F(x) = x² + 3'][i],360,800,37,white)
}
function substitution(p){
 const {a,b,d,white,sub,ink,grid,line,mark,math,arrow,box,plot,layer,pathLine,i,u,t}=p
 grid()
 const z=ramp(u,.02,.76)
 if(i<3){
  math('∫₀¹',121,437,68,white);math('2x',223,437,50,a);math('cos(',332,437,50,white)
  math('x²',412,437,50,b);math(')',455,437,50,white);math('dx',540,437,50,a)
  line(195,485,249,485,a,4);line(395,485,440,485,b,4);line(508,485,567,485,a,4)
  if(i>=1){
   arrow(223,500,223,597,a,4,12,z);arrow(415,500,415,597,b,4,12,z)
   p.pathLine([[540,502],[540,566],[280,566],[245,602]],a,2,[6,7])
   math('du',223,650,55,a);math('u',415,650,55,b)
  }
  math(i===0?'Kettenregel rückwärts':i===1?'u = x²':'0² = 0       1² = 1',360,787,36,white)
 }else{
  const P=x=>[135+410*x,694-249*Math.cos(x)]
  arrow(100,694,621,694,sub,2,13);arrow(135,714,135,385,sub,2,13)
  const limit=i===3?z:1
  const pts=Array.from({length:101},(_,k)=>P(k*limit/100))
  pathLine([[135,694],...pts,[135+410*limit,694]],a+'b6',2,[],true,a+'35')
  plot(P,0,1.08,96,b,6)
  mark(...P(limit),b)
  math('0',134,733,26,sub);math('1',548,733,26,sub);math('u',622,729,28,sub)
  math('cos(u)',399,419,36,b)
  math('sin('+num(limit,2)+')',338,613,37,a)
  math(['∫₀¹ cos(u) du','F(1) − F(0)','Fläche ≈ 0,84147'][i-3],360,810,34,white)
 }
}
function dgl(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,plot,text,layer,i,u,t}=p
 const z=ramp(u,.04,.84)
 const P=(x,y)=>[253+x*418,701-45*y],curve=(c,x)=>P(x,c*Math.exp(2*x))
 grid()
 arrow(70,701,636,701,sub,2,12);arrow(253,724,253,299,sub,2,12)
 math('t',630,730,27,sub);math('y',223,306,27,sub)
 for(let x=-.3;x<.9;x+=.12)for(let y=.8;y<8.1;y+=1.2){
  const [u,v]=P(x,y),theta=Math.atan2(-2*y*45,418)
  const dx=Math.cos(theta)*16,dy=Math.sin(theta)*16
  line(u-dx,v-dy,u+dx,v+dy,'#d7e6ff55',2)
 }
 if(i>=2)for(let c of [1,2,3,4,5])plot(x=>curve(c,x),-.4,Math.min(.88,Math.log(8.35/c)/2),113,b+'75',2.8)
 const factor=i<=1?1:i===2?lerp(1,3,z):3
 const end=Math.min(.87,.5*Math.log(8.35/factor))
 if(i>0)plot(x=>curve(factor,x),-.4,end,135,a,6,i===1?z:1)
 let x=i===0?lerp(-.36,.8,z):i===1?lerp(-.4,end,z):0
 const y=factor*Math.exp(2*x)
 if(i===0||i===5){
  const h=78/Math.hypot(418,90*y)
  line(...P(x-h,y-2*y*h),...P(x+h,y+2*y*h),d,4)
 }
 mark(...P(x,y),white)
 if(i>2){
  math('3',219,P(0,3)[1],34,d)
  math('(0, 3)',408,596,33,d)
 }
 math(['Steigung = 2 · Höhe','y = e^(2t)','C = '+num(factor,2),'y(0) = 3','C = 3','Tangente   y = 3 + 6t'][i],360,800,37,white)
}
function gradient(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,plot,clip,text,layer,i,u,t}=p
 const z=ramp(u,.05,.79),P=(x,y)=>[295+71*x,595-71*y]
 grid()
 clip(64,306,592,427,()=>{
  for(let k of [1,3,6,10,15,21,28]){
   const f=Math.sqrt(k)
   plot(v=>P(f*Math.cos(v),f/Math.SQRT2*Math.sin(v)),0,tau,153,k===6?a:'#81a0bb98',k===6?5:2)
  }
 })
 arrow(65,595,650,595,sub,2,12);arrow(295,730,295,307,sub,2,12)
 math('x',649,627,27,sub);math('y',267,307,27,sub)
 const start=P(2,1)
 line(...P(2,0),...start,sub,2,[5,6]);line(...P(0,1),...start,sub,2,[5,6])
 math('2',438,627,29,white);math('1',265,526,29,white)
 if(i===1||i===2)arrow(...start,...P(i===1?3.7:2,i===2?2.7:1),d,6,17,z)
 if(i>=3){
  const h=i===5?lerp(1.8,Math.SQRT1_2,z):1.8
  if(i===3||i===4)pathLine(p,[[2,1],[3.8,1],[3.8,2.8]])
  if(i===5)line(...P(.8,2.2),...P(3.2,-.2),white,3,[6,7])
  arrow(...start,...P(2+h,1+h),d,7,17,i===3?z:1)
  if(i===5)pathLine(p,[[2.15,1.15],[2.3,1],[2.15,.85]])
 }
 mark(...start,white)
 const labels=['P = (2, 1)','y bleibt konstant','x bleibt konstant','∇f = (2x, 4y)','∇f(2, 1) = (4, 4)','Senkrecht zur Höhenlinie']
 math(labels[i],360,798,37,white)
 function pathLine(p,pts){p.pathLine(pts.map(([x,y])=>P(x,y)),b,3,[6,4])}
}
module.exports={integral,stamm,substitution,dgl,gradient}
