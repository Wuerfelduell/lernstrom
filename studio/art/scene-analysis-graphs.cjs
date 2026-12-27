const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function sinlimit({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,clip,dot,arc}){
 grid()
 const small=i===2||i===3,ks=i===3?3:1
 const f=x=>small?Math.sin(ks*x)/(ks*x):(Math.sin(3*x)/x)**2
 const factor=small?1:9
 const bound=i===2?3.4:1.14
 const P=(x,y)=>[360+253*x/bound,709-293*y/factor]
 arrow(72,709,641,709,sub,2,13)
 arrow(360,751,360,338,sub,2,13)
 text(i===2?'u':'x',626,751,25,sub)
 line(86,416,632,416,d,2,[8,7])
 if(i>0)badge(small?'1':i<5?'?':'9',123,371,d,27)
 for(const s of [-1,1]){
  const x=s*bound*(.91-.892*ramp(u,.02,.9))
  plot(x=>P(x,f(x)),s*bound,s*.0001,92,small?b:a,6,i===0?ramp(u,.02,.84):1,true)
  const [X,Y]=P(x,f(x))
  if(i>=1&&i!==4){
    line(X,Y,X,709,b,2,[5,6]);mark(X,Y,b,7)
  }
 }
 if(i!==0){
   const x=bound*(.91-.892*ramp(u,.02,.9))
   badge((small?'Quotient':'Funktionswert')+' ≈ '+num(f(x),4),360,809,small?b:a)
 }else badge('0 / 0',360,809,d,28)
 dot(360,416,11,ink);arc(360,416,10,0,tau,d,3)
 if(i===4)badge('3 · 3 = 9',360,335,d,27)
}
function asymptote({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,clip}){
 grid()
 if(i>0&&i<4){
  const terms=['x','+ 1','+ 4/(x+1)']
  box(76,324,568,93,17,a+'0f',a+'52')
  math('(x² + 2x + 5) ÷ (x + 1)',360,372,45,white)
  const stage=(j,s,y,color)=>{if(j<=i)layer(j===i?ramp(u,.05,.47):1,()=>math(s,360,y,47,color))}
  stage(1,'x · (x + 1) = x² + x',498,b)
  if(i>=2){line(126,554,594,554,b,3);stage(2,'x + 5',616,a)}
  stage(3,'− (x + 1)',685,b)
  if(i===3)layer(ramp(u,.45,.75),()=>{line(245,725,475,725,b,3);badge('Rest 4',360,786,d,29)})
  if(i<3)badge(i===1?'Quotient beginnt mit x':'Was passt noch hinein?',360,766,a)
  return
 }
 const P=(x,y)=>[282+30*x,552-19.4*y],f=x=>x+1+4/(x+1)
 clip(64,308,592,469,()=>{
  arrow(70,552,643,552,sub,2,12)
  arrow(282,762,282,324,sub,2,12)
  line(...P(-1,-12),...P(-1,13),d+'96',2,[5,7])
  plot(x=>P(x,x+1),-8,12.4,109,b,4,1,true)
  for(const [x0,x1] of [[-8,-1.23],[-.78,12.4]])plot(x=>P(x,f(x)),x0,x1,211,a,6,i===0?ramp(u,.02,.8):1,true)
 })
 const x=lerp(-.36,10,ramp(t,22.7,33)),v=x+1
 if(i>=4){
   line(...P(x,f(x)),...P(x,v),d,5)
   mark(...P(x,f(x)),a,5);mark(...P(x,v),b,4)
   badge('Δy ≈ '+num(4/v,2),164,354,d)
   badge('x = '+num(x,2),473,704,sub,22)
 }
 badge(i===0?'Welche Gerade?':i===4?'Abstand in y-Richtung':'y = x + 1',360,808,b)
}
function exponent({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc}){
 grid()
 if(i<=2){
  const step=i===0?'4ˣ':i===1?'(2ˣ)²':'u²',base=i<2?'2ˣ':'u'
  const tiles=[step,'− 5 ·',base,'+ 4']
  for(let n=0;n<4;n++){
    const X=144+145*n
    if(n%2===0)box(X-69,368,138,121,22,(n?b:a)+'1d',n?b:a,3)
    math(tiles[n],X,430,54,n%2===1?white:n?b:a,131)
  }
  if(i===0)badge('Eine gemeinsame Basis?',360,695,d)
  else{
   arrow(144,504,261,608,a,5,16,ramp(u,.01,.58))
   arrow(434,504,366,608,b,5,16,ramp(u,.01,.58))
   layer(ramp(u,.35,.64),()=>{math(i===1?'2ˣ':'u = 2ˣ',318,669,68,b);if(i===2)badge('immer positiv',318,778,a)})
  }
  return
 }
 const P=(x,y)=>[119+93*x,545-65*y]
 arrow(89,545,632,545,sub,2,14)
 arrow(119,716,119,331,sub,2,14)
 text('u',620,578,29,sub)
 plot(x=>P(x,(x-1)*(x-4)),.26,4.76,120,a,6,i===3?ramp(u,.02,.78):1,true)
 for(const x of [1,4])layer(i===3?ramp(u,.43,.75):1,()=>{
   mark(...P(x,0),b);badge('u = '+x,P(x,0)[0],393,b)
   if(i===5)badge('x = '+(x===1?0:2),P(x,0)[0],787,d)
 })
 if(i===4)badge('2ˣ = 1   oder   2ˣ = 4',360,790,d)
}
function phase({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark}){
 grid()
 const P=(x,y)=>[170+101*x,569-123*y]
 arrow(68,569,642,569,sub,2,14)
 arrow(170,741,170,353,sub,2,14)
 text('t',641,609,26,sub)
 const S=i===0?pi/4*ramp(u,.11,.88):i===1?0:pi/4
 for(const x of [0,pi/4,pi/2,pi,5*pi/4])line(...P(x,-1.11),...P(x,1.14),sub+'57',1.8,[7,9])
 plot(x=>P(x,Math.sin(2*x)),-.92,4.58,160,b,4,1,true)
 if(i!==1)plot(x=>P(x,Math.sin(2*(x-S))),-.92,4.58,160,a,7,1,true)
 if(i===1||i===5){
  const Y=378
  line(170,Y,170+pi*101,Y,b,3)
  for(const X of [170,170+pi*101])line(X,Y-14,X,Y+14,b,4)
  badge('T = π',327,Y,b,24)
 }
 if(i>=2){
   const v=i===3?lerp(-.54,pi/4,ramp(u,.03,.77)):S
   mark(...P(v,Math.sin(2*(v-S))),d)
   if(i>=4){arrow(170,731,170+S*101,731,d,5,15);math('π/4',209,783,35,d)}
 }
 if(i<=1)badge(i===0?'zeitlich verschoben':'sin(2t)',360,805,i===0?a:b)
 if(i>=2)badge('sin(2t − π/2)',463,776,a,23)
}
module.exports={sinlimit,asymptote,exponent,phase}
