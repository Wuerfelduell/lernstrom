const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
function reibung(p){
 const {a,b,d,white,sub,ink,c,grid,line,mark,arrow,arc,box,math,text,layer,i,u,t}=p
 const f=ramp(u,.04,.74),force=[0,0,20*f,20,20+15*f,35+5*f][i]
 const x=332+(i===5?68*ramp(u,.23,.96):0),y=506
 grid()
 box(80,589,556,21,6,'#647485')
 for(let j=92;j<640;j+=24)line(j,610,j-19,629,sub,2)
 const g=c.createLinearGradient(x,y-82,x,y+80)
 g.addColorStop(0,'#614a36');g.addColorStop(1,'#291f21')
 box(x-100,y-81,200,162,9,g,a,4)
 for(let m of [-1,1])for(let n of [-1,1]){p.dot(x+82*m,y+63*n,6,a);p.dot(x+82*m,y+63*n,3,ink)}
 if(i<=1){
  arrow(x,y,x,321,b,6,18)
  arrow(x,y,x,691,d,5,16)
  mark(x,y,white)
  math('N = 100 N',478,351,34,b)
  math('G',x+44,661,35,d)
 }else{
  math('F = '+num(force,0)+' N',x,380,39,a)
  arrow(x+91,y,x+91+force*3.32,y,a,7,19)
  if(i<5){
   const h=i===2?0:force
   arrow(x,586,x-h*3.32,586,b,7,19)
   math(i===2?'?':num(h,0)+' N',x-133,663,35,b)
  }else{
   for(let j=0;j<3;j++)line(169,475+j*30,x-116,475+j*30,d,3)
   text('gleitet',x,y,29,d)
  }
 }
 if(i>0){
  box(120,754,456,13,6,'#ffffff27')
  box(120,754,Math.max(1,456*force/40),13,6,force>35?d:b)
  line(519,735,519,779,d,4)
  math('0',119,808,25,sub);math('35 N',519,808,30,d)
 }else math('Gleichgewicht',360,787,34,white)
}
function spannung(p){
 const {a,b,d,white,sub,ink,c,grid,line,mark,arrow,box,math,text,layer,pathLine,i,u,t}=p
 grid()
 const f=ramp(u,.06,.75)
 function bar(k,y,h,col){
  const first=k===0,dim=i===3&&!first||i===4&&first,active=i>=3&&(!dim)
  const amount=first?20:40
  layer(dim?.42:1,()=>{
   const X=197,Y=y-h/2
   const g=c.createLinearGradient(0,Y,0,y+h/2)
   g.addColorStop(0,'#4d677c');g.addColorStop(.24,'#bdd4db');g.addColorStop(.68,'#526780');g.addColorStop(1,'#203048')
   box(X,Y,324,h,4,g)
   pathLine([[X,Y],[X+27,Y-25],[548,Y-25],[521,Y]],sub,2,[],true,'#8799a6')
   pathLine([[521,Y],[548,Y-25],[548,Y+h-25],[521,Y+h]],col,3,[],true,col+'b1')
   arrow(X,y,76,y,white,6,17,i===0?f:1)
   arrow(548,y-11,669,y-11,white,6,17,i===0?f:1)
   const cut=354
   if(i>=1){
    const shift=i===1?52*f:52
    pathLine([[cut,Y],[cut+27,Y-25],[cut+27,Y+h-25],[cut,Y+h]],col,3,[],true,col+'da')
    for(let n=0;n<3;n++)arrow(cut+17,Y-8+h*(2*n+1)/6,cut+17+shift*(first?1:1.75),Y-8+h*(2*n+1)/6,col,3,9)
   }
   math(i===0?'600 N':active?amount+(i===5?' MPa':' N/mm²'):'A = '+(first?'30':'15')+' mm²',360,y+h/2+50,37,col)
  })
 }
 bar(0,421,112,a);bar(1,670,56,b)
 math(i===5?'20 MPa    →    40 MPa':i===1?'Fläche halbiert':i>=3?'Spannung verdoppelt':'Gleiche Zugkraft',360,809,34,white)
}
function balken(p){
 const {a,b,d,sub,white,ink,grid,math,line,mark,arrow,dot,box,pathLine,layer,text,i,u,t}=p
 grid()
 const left=127,right=593,mid=360,y=412,z=ramp(u,.04,.82)
 const X=x=>left+(right-left)*x/4
 box(96,y-9,528,18,4,'#a8b7c8')
 for(let x of [left,right]){
  pathLine([[x,y+8],[x-24,y+44],[x+24,y+44]],sub,3,[],true,'#34445c')
  if(x===right)for(let k of [-12,12])dot(x+k,y+51,6,sub)
  line(x-33,y+59,x+33,y+59,white,3)
  if(i>=1)arrow(x,y+69,x,y+9,b,5,14,i===1?z:1)
 }
 arrow(mid,y-130,mid,y-10,d,6,17,i?1:z)
 math('120 N',463,326,31,d)
 if(i<2){
  if(i===1){
   math('60 N',207,504,31,b);math('60 N',510,504,31,b)
  }
  line(left,609,right,609,sub,2)
  for(const x of [left,mid,right])line(x,594,x,627,sub,3)
  for(const x of [244,476])math('2 m',x,659,35,sub)
  text('Mittige Einzellast',360,772,32,white)
  return
 }
 const q=589,m=800
 line(left,q,right,q,sub,2)
 math('Q',77,q,33,b)
 line(mid,y+16,mid,i>=4?m:q+66,'#ccddff75',2,[5,6])
 const progress=i===2?z*.5:i===3?.5+z*.5:1
 box(left,q-54,(mid-left)*Math.min(1,progress*2),54,0,b+'35')
 line(left,q-54,X(Math.min(2,progress*4)),q-54,b,5)
 math('+60',229,q-80,27,b)
 if(i>=3){
  line(mid,q-54,mid,q+54,d,5)
  box(mid,q,(right-mid)*(2*progress-1),54,0,d+'35')
  line(mid,q+54,X(progress*4),q+54,d,5)
  math('−60',517,q+81,27,d)
 }
 if(i<4){
  mark(X(4*progress),i===2?q-54:q+54,white,8)
  math(i===2?'Q = +60 N':'60 N − 120 N = −60 N',360,775,35,white)
  return
 }
 math('M',77,m,33,a);line(left,m,right,m,sub,2)
 const end=i===4?4*z:4
 const T=x=>[X(x),m-53*Math.min(x,4-x)]
 const points=[T(0),T(Math.min(2,end)),T(end)]
 pathLine([...points,[X(end),m]],a,0,[],true,a+'27')
 pathLine(points,a,5)
 const pos=i===4?end:i===5?z*2:2+2*z
 mark(...T(pos),a)
 if(i>4)math('120 Nm',260,684,27,a)
}
function fachwerk(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,arc,box,dot,pathLine,layer,text,i,u,t}=p
 const x=346,y=583,z=ramp(u,.04,.79)
 const P=(r,angle)=>[x+r*Math.cos(angle),y-r*Math.sin(angle)]
 const alpha=pi/3
 grid()
 for(let [n,angle,col] of [[1,pi,a],[2,0,a],[3,alpha,b]]){
  const v=n===3&&i>=4?ramp((i-4)+u,0,.62):0
  layer(i===0?1:.27,()=>{
   line(x,y,...P(244,angle),'#243346',26)
   line(x,y,...P(244,angle),sub,17)
   mark(...P(244,angle),white)
  })
  if(i)layer(1-v,()=>arrow(x,y,...P(205,angle),col,7,18,i===1?z:1))
  const [X,Y]=P(183,angle)
  math(['','S₁','S₂',i>=4?'S₃ = 0':'S₃'][n],X+(n===3?81:0),Y-(n===3?3:44),36,n===3&&i>=4?d:col)
 }
 dot(x,y,24,ink);mark(x,y,white,11)
 if(i===2){
  line(62,y+48,640,y+48,d,3,[8,6])
  text('gleiche Wirkungslinie',360,687,28,d)
 }
 if(i===3||i===4){
  const [X,Y]=P(205,alpha)
  arc(x,y,71,-alpha,0,b,3)
  math('α',x+93,y-52,32,b)
  layer(i===3?z:1-z,()=>{
   line(x,Y,X,Y,white,2,[6,6])
   arrow(x,y-22,x,Y,d,5,14)
  })
 }
 math(['Unbelasteter Knoten','Freischnitt','Keine vertikale Komponente','Nur S₃ wirkt schräg','Nullstab','Gleichgewicht'][i],360,781,34,white)
}
function kraefte(p){
 const {a,b,d,white,sub,ink,grid,line,mark,arrow,math,layer,i,u,t}=p
 const z=ramp(u,.03,.87)
 const P=(x,y)=>[255+52*x,648-52*y]
 for(let x=-3;x<=7;x++)line(...P(x,-.5),...P(x,4.7),'#fff2',1)
 for(let y=0;y<5;y++)line(...P(-3.3,y),...P(7.2,y),'#fff2',1)
 arrow(...P(-3.38,0),...P(7.7,0),sub,2,12);arrow(...P(0,-.55),...P(0,6.25),sub,2,12)
 arrow(...P(0,0),...P(6,2),a,7,18,i===0?z:1)
 math('F₁',516,609,37,a)
 if(i>=1){
  arrow(...P(0,0),...P(-3,2),i===1?b:b+'52',6,17,i===1?z:1)
  math('F₂',104,503,37,b)
 }
 if(i>=2){
  const f=i===2?z:1
  arrow(...P(6*f,2*f),...P(6*f-3,2*f+2),b,7,18)
  line(...P(-3,2),...P(3,4),sub,3,[7,6])
  math('F₂',566,454,35,b)
 }
 if(i>=3)arrow(...P(0,0),...P(3,0),white,4,13,i===3?z:1)
 if(i>=4)arrow(...P(3,0),...P(3,4),white,4,13,i===4?z:1)
 if(i>=5){arrow(...P(0,0),...P(3,4),d,8,19,z);math('R',294,507,38,d)}
 mark(...P(0,0),white)
 if(i>=3)math('3',329,691,31,white)
 if(i>=4)math('4',439,556,31,white)
 math(['6 rechts   ·   2 hoch','3 links   ·   2 hoch','Anfang an Spitze','x-Komponente','y-Komponente','Betrag der Summe'][i],360,793,35,white)
}
module.exports={reibung,spannung,balken,fachwerk,kraefte}
