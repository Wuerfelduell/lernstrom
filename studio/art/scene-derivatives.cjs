const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
function produktregel(p){
 const {a,b,d,white,sub,ink,grid,math,line,box,arrow,text,mark,layer,i,t,u}=p
 grid()
 const x=146,y=696,w=323,h=235
 const scale=i===0?.34+.66*ramp(u,0,.8):i<3?1:i===3?1-.87*ramp(u,.18,.99):.13-.118*ramp(i-4+u,0,1)
 const dx=100*scale,dy=78*scale
 const right=i===1?ramp(u,.04,.5):1,above=i===0||i>2?1:i===2?ramp(u,.04,.5):0
 box(x,y-h,w,h,0,'#1b2b47',sub,2)
 math('u · v',x+w/2,y-h/2,58,white)
 math('u',x+w/2,y+39,36,white);math('v',x-41,y-h/2,36,white)
 if(right>0)box(x+w,y-h,dx*right,h,0,a+'a3',a,2)
 if(above>0)box(x,y-h-dy*above,w,dy*above,0,b+'a0',b,2)
 if(i===0||i>=3)box(x+w,y-h-dy,dx,dy,0,d,d,2)
 if(i<4){
  if(i===0||i>1)math('Δv',x-43,y-h-dy/2,31,b)
  math('Δu',x+w+dx/2+8,y+39,31,a)
  if(i===1)arrow(634,550,577,550,a,5,14,ease(u*2))
  if(i===2)arrow(303,320,303,374,b,5,14,ease(u*2))
  if(i===3)arrow(603,327,x+w+dx*.6+6,y-h-dy*.54-7,d,5,14)
  if(i===0){arrow(x+w+dx+20,y-h+116,x+w+dx+65,y-h+116,a);arrow(x+162,y-h-dy-12,x+162,y-h-dy-60,b)}
 }else{
  arrow(609,556,x+w+10,556,a)
  arrow(299,360,299,y-h-10,b)
  math(i===4?'u′ · v':'1 · t²',160,327,39,a)
  math('+',331,327,37,sub)
  math(i===4?'u · v′':'t · 2t',494,327,39,b)
 }
 const parts=i===5?['t²','+ 2t²','= 3t²']:i===4?['v · u′','+ u · v′','+ 0']:['v · Δu','+ u · Δv','+ Δu · Δv']
 parts.forEach((s,j)=>layer(i===0||j<i?1:.14,()=>math(s,[161,338,546][j],801,35,[a,b,d][j],183)))
}
function quotient(p){
 const {a,b,d,sub,white,ink,box,math,line,grid,arrow,layer,i,u,t,text}=p
 grid()
 const f=ramp(u,.08,.54)
 function frac(x,y,top,bot,col,width=174){
  math(top,x,y-50,51,col,width-8);line(x-width/2,y,x+width/2,y,col,4);math(bot,x,y+50,51,white,width-8)
 }
 const tag=['Bruch','Beide Seiten mal v','Produktregel','Auf beiden Seiten − fv′','Einsetzen und teilen','Zähler und Nenner ableiten','Gleiche Terme fallen weg'][i]
 text(tag,360,326,31,sub)
 if(i===0||i===1){
  math('f',159,472,67,a);math('=',321,472,59,white);frac(472,472,'u','v',b)
  layer(i===1?f:0,()=>{
   math('· v',224,472,50,d);math('· v',608,472,50,d);line(452,554,492,489,d,4);line(598,498,632,445,d,4)
  })
  math(i===0?'v ≠ 0':'f · v = u',360,703,64,i===0?d:white)
 }else if(i===2){
  math('f · v',236,460,68,a);math('= u',484,460,68,b)
  arrow(227,525,144,609,a,4,16,f);arrow(242,525,331,609,d,4,16,ramp(u,.26,.7))
  layer(f,()=>math('f′v',144,681,58,a))
  layer(ramp(u,.25,.6),()=>math('+ fv′',308,681,58,d))
  layer(ramp(u,.42,.8),()=>math('= u′',510,681,58,b))
 }else if(i===3){
  math('f′v',123,460,55,a);math('+ fv′',281,460,55,d);math('= u′',480,460,55,b)
  math('− fv′',281,547,45,d);math('− fv′',520,547,45,d)
  line(71,611,634,611,sub,2)
  layer(f,()=>{math('f′v',119,704,51,a);math('= u′',315,704,51,b);math('− fv′',524,704,51,d)})
 }else if(i===4){
  math('f′v = u′ −',248,469,50,white);frac(435,469,'u','v',a,83);math('· v′',541,469,50,d)
  layer(f,()=>{math('f′ =',144,711,55,a);frac(419,711,'u′v − uv′','v²',white,346)})
 }else if(i===5){
  frac(192,528,'x','x + 1',a,213)
  arrow(328,484,451,484,a,4,14,f);arrow(328,580,451,580,d,4,14,ramp(u,.34,.77))
  layer(f,()=>math('u′ = 1',554,484,43,a,169))
  layer(ramp(u,.34,.77),()=>math('v′ = 1',554,580,43,d,169))
  math('1 · (x + 1) − x · 1',360,749,47,white)
 }else{
  const terms=['x','+','1','−','x']
  terms.forEach((s,j)=>math(s,180+j*90,431,53,[0,4].includes(j)?d:white))
  ;[180,540].forEach(x=>line(x-24,456,x-24+48*f,456-50*f,d,4))
  line(121,478,601,478,white,3);math('(x + 1)²',360,537,49,white)
  layer(f,()=>{math('f′ =',161,722,48,a);frac(428,718,'1','(x + 1)²',a,283)})
 }
}
function wende(p){
 const {a,b,d,white,sub,ink,box,math,line,axis,mark,grid,plot,text,layer,i,u,t}=p
 const P=axis(355,510,190,126,1.42,1.55)
 const n=i<3?3:4
 const curve=(power,x)=>P(x,x**power)
 if(i===0)plot(x=>curve(4,x),-1.11,1.11,117,b,6,ramp(u,0,.52))
 plot(x=>curve(n,x),-1.11,0,94,i===0?a:n===3?d:b,7,i===0?ramp(u,0,.35):1)
 plot(x=>curve(n,x),0,1.11,94,i===0?a:b,7,i===0?ramp(u,.35,.72):1)
 const z=lerp(-.89,.89,ramp(u,.05,.95))
 if(i>0){
  const slope=n*z**(n-1),dy=slope*126,dx=190,h=93/Math.hypot(dx,dy)
  line(...P(z-h,z**n-slope*h),...P(z+h,z**n+slope*h),white,4)
  mark(...curve(n,z),white,7)
 }
 mark(...P(0,0),i===0?white:a)
 if(i===0){math('x³',127,592,44,a);math('x⁴',212,326,44,b)}
 else math(n===3?'x³':'x⁴',487,329,41,white)
 const labels=i===0?['Beide haben','Steigung 0']:n===3?['f″ < 0','f″ > 0']:['g″ > 0','g″ > 0']
 labels.forEach((s,j)=>{
  const col=i===0?sub:!j&&n===3?d:b, on=j?z>0:z<0
  box(83+j*287,752,260,63,18,col+(on?'38':'0f'),col+'79')
  math(s,213+j*287,784,35,col)
 })
}
function spline(p){
 const {a,b,d,white,sub,box,math,line,grid,plot,mark,arrow,text,layer,i,u}=p
 grid()
 const P=(x,y)=>[183+352*x,572-209*y]
 line(...P(-.35,0),...P(0,0),a,8);line(...P(1,1),...P(1.35,1),a,8)
 const z=ramp(u,.1,.79)
 if(i<2)line(...P(0,0),...P(1,1),sub,3,[8,10])
 const curve=x=>P(x,3*x*x-2*x**3)
 if(i>=1)plot(curve,0,1,100,b,7,i===1?z:1)
 if(i===1||i===5){
  for(const [x,y] of [[0,0],[1,1]])arrow(...P(x-.16,y),...P(x+.24,y),d,4,14,ramp(u,0,.4))
 }
 if(i>=2)mark(...curve(z),white,7)
 mark(...P(0,0),a);mark(...P(1,1),a)
 math('(0, 0)',185,626,32,sub);math('(1, 1)',535,313,32,sub)
 const rows=[
 ['Start links','Ziel rechts'],['p(0) = 0       p(1) = 1','p′(0) = 0       p′(1) = 0'],
 ['p(0) = d = 0','p′(0) = c = 0'],['p(1) = a + b = 1','p′(1) = 3a + 2b = 0'],
 ['3a + 2b − 2(a + b) = 0 − 2','a = −2      b = 1 − a = 3'],['Höhe und Steigung passen','p″(0) = 6     p″(1) = −6']
 ][i]
 rows.forEach((s,j)=>layer(j?.37+.63*z:1,()=>math(s,360,704+j*80,39,j?d:white,574)))
}
function tanh(p){
 const {a,b,d,white,sub,grid,math,line,mark,plot,text,arrow,box,layer,i,u,t}=p
 const span=i<4?10:4,z=span*ramp(u,.016,.98),xs=436/span
 grid()
 const P=(t,val)=>[166+xs*t,678-35*val]
 arrow(147,678,643,678,sub,2,12);arrow(166,697,166,320,sub,2,12)
 math('t',632,710,31,white);math(i<4?'h':'v',142,329,32,white)
 const H=x=>Math.log(Math.cosh(x))
 const curve=x=>P(x,i<4?(80-8*H(x))/10:8*Math.tanh(x))
 if(i<4){
  const end=curve(z)
  plot(curve,0,span,100,sub,3);plot(curve,0,z,100,a,7)
  math('80',133,398,27,sub)
  const Y=end[1]
  line(95,393,95,668,sub+'7a',2,[5,9]);mark(95,Y,d,14)
  line(112,Y,end[0],Y,d,2,[5,9]);mark(...end,a)
  if(i>=1){
   let m=.8*Math.tanh(z)*35/xs
   line(end[0]-57,end[1]-57*m,end[0]+45,end[1]+45*m,white,4)
  }
  text('Höhe',365,331,29,sub)
 }else{
  line(...P(0,8),...P(4.05,8),d,3,[8,7])
  math('8',122,398,32,d)
  plot(curve,0,4,113,b,7);mark(...curve(z),white)
  text('Tempo',368,329,29,sub)
 }
 const note=['h(0) = 80','D[80, t] = 0','cosh′(t) = sinh(t)','sinh(t) / cosh(t) = tanh(t)','v(0) = 0','tanh(t) → 1'][i]
 math(note,360,785,41,i>=4?b:a)
}
module.exports={produktregel,quotient,wende,spline,tanh}
