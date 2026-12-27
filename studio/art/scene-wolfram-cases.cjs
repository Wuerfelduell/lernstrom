const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
const mono=(p,s,x,y,color,size=37,max=575)=>p.text(s,x,y,size,color,'center','mono',500,max)
function funktion(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,layer,dot,text,i,u,t}=p
 const z=ramp(u,.08,.8)
 grid()
 const expression=i>=3?'f[x_] := x^2 + 1':'f[x] = x^2 + 1'
 box(76,331,568,147,21,ink+'db',a+'73',2)
 for(let j=0;j<3;j++)dot(109+j*24,359,5,[d,b,a][j])
 layer(i===2?1-z:1,()=>mono(p,expression,360,411,white,40,509))
 if(i===2)layer(z,()=>mono(p,'Clear[f]',360,411,b,43))
 if(i>=3)line(240,439,240+24*(i>3?1:z),439,d,5)
 const rows=i===5?[[3,10],[4,17]]:i===4?[[3,'3² + 1']]:i===3?[['x_','x² + 1']]:i===2?[[3,'f[3]']]:[['x','x² + 1'],[3,'f[3]']]
 rows.forEach(([lhs,rhs],k)=>{
  const y=571+132*k,col=i<3&&lhs===3?d:i>2?b:a
  const f=i<=1?k===0?1:z:k===0?z:ramp(u,.31,.98)
  box(95,y-45,171,90,18,'#111a30',col)
  mono(p,'f['+lhs+']',181,y,col,38,151)
  arrow(287,y,390,y,col,5,16,f)
  layer(f,()=>{
   box(418,y-45,195,90,18,col+'18',col+'6e')
   math(rhs,515,y,43,col,171)
  })
 })
 text(['Eingabe und Ergebnis','Nur x passt','Definition gelöscht','Muster für eine Eingabe','3 statt x','Zwei Aufrufe'][i],360,809,29,white)
}
function genau(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,arc,box,layer,pathLine,text,i,u,t}=p
 grid()
 const z=ramp(u,.01,.77),r=150,x=356,y=502
 if(i<=2||i===5){
  const count=i===0?2:i===1?2+z:3
  for(let k=0;k<6;k++){
   const points=[[x,y]]
   const z0=-pi/2+k*pi/3+.021
   for(let j=0;j<=41;j++){const v=z0+(pi/3-.042)*j/41;points.push([x+r*Math.cos(v),y+r*Math.sin(v)])}
   pathLine(points,sub+'85',2,[],true,k<2?a+'af':k===2?b+'15':'#213046')
   if(k===2&&count>2)layer(count-2,()=>pathLine(points,b,2,[],true,b+'b9'))
  }
  if(i>=2)line(x,y-r-15,x,y+r+15,white,4)
  math('1/3',589,434,40,a);if(i>0)math('+ 1/6',594,591,35,b,117)
  math(i===0?'0,3333333333…':i===1?'2/6 + 1/6':'3/6 = 1/2',360,765,49,white)
 }else{
  const exp=i===3?'N[1/3, 10]':'1. / 3'
  mono(p,exp,360,369,a,49)
  arrow(360,431,360,500,sub,4,14,z)
  box(76,542,568,109,20,ink,b+'66')
  const digits='0.3333333333333333'
  mono(p,digits.slice(0,2+Math.floor((i===3?10:16)*z)),360,596,white,43)
  if(i===3)text('10 signifikante Stellen',360,753,31,b)
  else mono(p,'MachinePrecision',360,752,d,34)
 }
}
function lichtmix(p){
 const {a,b,d,white,sub,ink,grid,line,mark,arrow,arc,box,layer,math,text,dot,radial,i,u,t}=p
 const z=ramp(u,.03,.87)
 grid()
 const time=i===0?0:i===1?2*z:i===2?2+2*z:i===5?4-4*z:i===6?4*z:4
 const av=40*2**(-time/2),bv=32*2**(-time/4)
 for(let [x,v,base,col,n] of [[197,av,40,a,1],[522,bv,32,b,2]]){
  const r=81*Math.sqrt(v/base)
  radial(x,465,r*1.82,col+'91')
  arc(x,465,99,0,tau,sub+'55',3)
  arc(x,465,99,-pi/2,-pi/2+tau*v/base,col,7)
  dot(x,465,r,col,true)
  math(i<5?(n===1?'a':'b'):num(v,1),x,465,34,ink,2*r-5)
  math(i===0?'Start '+n:i<=2?(n===1?'2 min':'4 min'):i<5?(n===1?'a / 4':'b / 2'):(n===1?'a = 40':'b = 32'),x,617,35,col)
 }
 math('t = '+num(time,1)+' min',360,308,34,white)
 const formula=i===4?'(a + 2b) − (a + b) = 104 − 72':i===3?'a / 4 + b / 2 = 26':'Summe ≈ '+num(av+bv,1)
 math(formula,360,757,42,white)
}
function tangentenschnitt(p){
 const {a,b,d,white,sub,ink,grid,line,mark,arrow,math,plot,text,layer,i,u,t}=p
 const z=ramp(u,.04,.86)
 grid()
 const P=(x,y)=>[118+130*x,698-33*y],f=x=>P(x,x*x)
 arrow(...P(-.35,0),...P(4.05,0),sub,2,12);arrow(...P(0,-1),...P(0,12.25),sub,2,12)
 math('x',637,735,27,sub);math('y',84,316,27,sub)
 plot(f,-.2,3.43,136,white,6)
 for(let [x,col] of [[1,a],[3,b]]){
  const T=v=>P(v,2*x*v-x*x),lo=x===1?.18:1.35,hi=x===1?3.9:3.47
  line(...P(x,0),...P(x,x*x),sub,2,[5,6]);math(x,P(x,0)[0],733,30,col)
  const active=i===2&&x===1||i===3&&x===3
  const amount=i<2?.3+.7*z:active?z:i===2&&x===3?.24:1
  layer(x===3&&i===2?.35:1,()=>{
   line(...T(lerp(x,lo,amount)),...T(lerp(x,hi,amount)),col,5)
   mark(...T(x),col)
  })
 }
 if(i===1||i===2||i===3){
  let x=i===2?1:i===3?3:1+z*2
  math('m = '+num(2*x,1),245,376,42,x===1?a:x===3?b:d)
  if(i===1)mark(...f(x),d)
 }
 if(i>=4){
  const [x,y]=P(2,3)
  layer(z,()=>{line(x,y,x,P(2,0)[1],d,3,[4,6]);mark(x,y,d)})
  math('2',x,735,29,d)
  if(i===6){
   line(x,y,...f(2),d,4);mark(...f(2),white,5)
   math('S (2, 3)',239,438,34,d)
  }
 }
 const labels=['zwei Berührpunkte','f′(x) = 2x','2x − 1','6x − 9','T₁ = T₃','x = 2','f(2) − 3 = 1']
 math(labels[i],360,808,35,white)
}
function intervall(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,arc,box,plot,text,layer,i,u,t}=p
 const z=ramp(u,.02,.84)
 const P=x=>[123+x*150,520-136*Math.sin(2*x)]
 grid()
 if(i>0)box(123,356,pi*150,315,12,a+'12',a+'52')
 line(123,355,123,679,sub,2,[6,6])
 arrow(62,520,658,520,sub,2,14)
 plot(P,-.29,pi+.23,162,b,6,i===0?z:1)
 if(i>0)for(let k=0;k<=2;k++){
  const [x,y]=P(pi*k/2)
  const active=i<5||k===1||u<.52
  if(active)mark(x,y,d,9)
  else {p.dot(x,y,12,ink);arc(x,y,11,0,tau,d,3)}
  math(['0','π/2','π'][k],x,713,35,active?white:sub)
 }
 if(i===2||i===3){
  const m=pi*z
  mark(...P(m),white)
  math(i===2?'2x = '+num(2*z,2)+'π':'x = '+num(z,2)+'π',360,315,32,a)
 }
 if(i===4)mono(p,'Sin[2 x] == 0 && 0 <= x <= Pi',360,800,a,29)
 else math(['sin(2x)','[0, π]','k = 0, 1, 2','Abstand  π/2','',''][i]||(u<.52?'[0, π]    →    3':'(0, π)    →    1'),360,802,35,white)
}
module.exports={funktion,genau,lichtmix,tangentenschnitt,intervall}
