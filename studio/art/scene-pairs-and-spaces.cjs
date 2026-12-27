const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
function paare(p){
 const {a,b,d,white,sub,ink,text,line,math,box,dot,mark,arc,layer,arrow,grid,i,u,t}=p
 const cols=[a,b,d],P=(j,k)=>[283+206*j,655-k*130]
 grid()
 const flip=i===5?ramp(u,.15,.65):0
 for(let j=0;j<2;j++){
  const [x,y]=P(j,0)
  math(String(1+j),x,749,38,white)
  for(let k=0;k<3;k++){
   const [cx,cy]=P(j,k),col=cols[k],focus=i<2||i===4||i===2&&!j||i===3&&j||i===5&&j===1&&k===2
   const show=i===1?ramp(u,.05+.1*k,.45+.1*k):i===2&&j?0:i===2||i===3&&j?ramp(u,.01+.18*k,.35+.18*k):1
   const v=focus?1:.32
   if(!j){dot(120,cy,20,col);math('abc'[k],120,cy,29,ink)}
   layer(v,()=>{box(cx-88,cy-55,176,110,18,col+'0e',col+'70')
    layer(show,()=>{
     const r=j?22:14
     dot(cx-(i<2?0:50),cy,r,col,true)
     if(i>1){
      const xy=[String(1+j),'abc'[k]]
      if(flip>.5)xy.reverse()
      math('('+xy.join(', ')+')',cx+22,cy,34,white)
     }
    })
   })
  }
 }
 line(179,319,179,719,sub,2);line(89,719,593,719,sub,2)
 const label=['2 Größen  ·  3 Farben','Spalte × Zeile','Größe 1','Größe 2','2 × 3 = 6','A × B    →    B × A'][i]
 text(label,360,301,29,white)
 if(i===5)math(flip>.5?'Farbe zuerst':'Größe zuerst',360,809,33,d)
}
function windschief(p){
 const {a,b,d,sub,ink,white,arrow,mark,line,math,pathLine,layer,text,box,i,u,t}=p
 const az=.62+.18*Math.sin(t*.34),el=.39+.058*Math.cos(t*.32)
 const ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el)
 const P=([x,y,z])=>[266+66*(ca*x-sa*y),646+66*(se*(sa*x+ca*y)-ce*z)]
 const G=s=>[s,0,0],H=s=>[2,s,4+s]
 const L=(p,q,c,w=2,dash=[])=>line(...P(p),...P(q),c,w,dash)
 for(let k=-2;k<=4;k++)L([k,-2,0],[k,2,0],'#c4cdee27',1)
 for(let k=-2;k<=2;k++)L([-2,k,0],[4,k,0],'#c4cdee34',1)
 const g=G(2),h=H(-2),z=ramp(u,.07,.82)
 const A=G(i<5?0:i===5?2*z:2),B=H(i<5?0:i===5?-2*z:-2)
 const v=i===0?ramp(u,.37,.87):1
 L(G(-3),G(4.85),a,6)
 layer(.36+.64*v,()=>L(H(-3.6),H(1.05),b,6))
 const [x1,y1]=P(G(-2.6)),[x2,y2]=P(H(.28))
 math('g',x1-9,y1-37,38,a);math('h',x2+47,y2-12,38,b)
 if(i===0)arrow(...P(G(0)),...P(G(2)),white,4,16,z)
 if(i===1){
  const k=-3+3.68*z
  L(H(k),[2,k,0],sub,2,[7,6]);mark(...P(H(k)),white)
 }
 if(i===2){
  const O=G(2)
  arrow(...P(O),...P(G(4)),a,7,18)
  arrow(...P(O),...P([2,1.4,1.4]),b,6,17)
  arrow(...P(O),...P(h),d,5,17,z)
  mark(...P(O),white)
  math('n',P(h)[0]+26,P(h)[1]+40,36,d)
 }
 if(i>=3){
  if(i>=4){
   const F=[0,-2,2]
   L(G(0),F,d,3,[6,7]);L(F,H(0),sub,2,[6,7])
   if(i===4)arrow(...P(G(0)),...P(F),d,6,18,z)
   if(i===5)pathLine([G(0),H(0),h,g].map(P),d+'77',1,[],true,d+'0b')
  }
  if(i>=5)L(g,h,d,2,[6,5])
  arrow(...P(A),...P(B),i>=5?d:white,6,18,i===3?z:1)
  mark(...P(A),a);mark(...P(B),b)
  math(i===6?'g(2)':i===5?'g(s)':'P',P(A)[0]-9,P(A)[1]+49,32,a)
  math(i===6?'h(−2)':i===5?'h(t)':'Q',P(B)[0]+(i>=5?78:-59),P(B)[1]-(i>=5?27:0),32,b)
  if(i===6){
   pathLine([[2.42,0,0],[2.42,-.30,.30],[2,-.30,.30]].map(P),white,3)
   pathLine([[2,-2.27,1.73],[2,-2,1.46],[2,-1.73,1.73]].map(P),white,3)
  }
 }
 box(71,763,578,61,17,ink+'dd')
 math(['u = (1, 0, 0)','v = (0, 1, 1)','n ⟂ u     n ⟂ v','P = (0, 0, 0)    Q = (2, 0, 4)','(2, 0, 4) · (0, −1, 1) = 4','∣n∣ = √(1 + 1)','h(−2) − g(2) = 2n'][i],360,794,32,i>1?d:white,530)
}
function frei(p){
 const {a,b,d,white,sub,ink,axis,arrow,math,grid,line,box,mark,layer,text,i,u,t}=p
 const z=ramp(u,.11,.73)
 if(i<=2){
  grid()
  const labels=[['x','+ 2y','=','6'],['2x','+ 4y','=','12']]
  labels.forEach((v,k)=>layer(!k||i>1?1:z,()=>{
   const center=445+132*k
   box(97,center-48,528,96,23,k?b+'15':a+'15',k?b:a)
   v.forEach((txt,j)=>math(k&&i===2&&z>.65?['0','+ 0','=','0'][j]:txt,[177,318,448,543][j],center,47,k?b:a))
  }))
  if(i===2){
   arrow(71,450,71,564,d,4,16,z)
   math('−2 · (x + 2y = 6)',360,694,37,d)
   layer(z,()=>text('Keine zusätzliche Bedingung',360,779,32,white))
  }else text(i?'Zweite Zeile = doppelte erste':'Zwei Unbekannte',360,732,33,white)
 }else{
  const P=(x,y)=>[275+41*x,616-63*y]
  for(let n=-4;n<=8;n++)line(...P(n,-1.5),...P(n,4.7),'#fff2',1)
  for(let n=-1;n<=4;n++)line(...P(-4,n),...P(8,n),'#fff2',1)
  arrow(...P(-4.3,0),...P(8.7,0),sub,2,13);arrow(...P(0,-1.6),...P(0,4.92),sub,2,13)
  math('y',245,315,30,sub);math('x',628,645,30,sub)
  line(...P(-3,4.5),...P(8.4,-1.2),a,6)
  const r=i===3?z:i===4?1+z:lerp(-1,4,ramp(u,.05,.92))
  for(let k=0;k<=3;k++)mark(...P(6-2*k,k),a,5)
  if(i===4){
   arrow(...P(4,1),...P(2,1),d,4,14,ramp(u,.02,.4))
   arrow(...P(2,1),...P(2,2),b,4,14,ramp(u,.42,.8))
   math('−2',404,595,27,d);math('+1',328,516,25,b)
  }
  mark(...P(6-2*r,r),white,9)
  const value=Math.round(r*10)/10
  math('t = '+num(value,1)+'     →     ('+num(6-2*value,1)+'  ∣  '+num(value,1)+')',360,791,37,white)
 }
}
function folge(p){
 const {a,b,d,sub,white,ink,box,mark,dot,line,math,arrow,pathLine,layer,i,u,t}=p
 const z=ramp(u,.08,.91),sx=30,sy=i<=1?186:i===2?186+585*z:771
 const X=k=>86+sx*k,Y=y=>547-y*sy
 const count=i===0?Math.floor(1+z*11):i===1?Math.floor(6+z*11):17
 const eps=i===5?.1-.033*z:.1
 if(i>=3){
  box(87,Y(eps),542,2*sy*eps,1,a+'18')
  for(let h of [-1,1])line(87,Y(h*eps),629,Y(h*eps),a,2,[6,7])
 }
 arrow(86,547,642,547,sub,2,14);arrow(86,765,86,315,sub,2,14)
 math('n',651,570,27,sub)
 const point=k=>[X(k),Y((k%2?-1:1)/k)]
 p.clip(88,317,536,437,()=>{
  for(let k=1;k<=count;k++){
   const [x,y]=point(k),col=i>=3?(1/k<eps?a:d):k%2?d:b
   line(x,Y(0),x,y,col+'90',2)
   dot(x,y,7,col,true)
  }
 })
 for(let k of [1,5,10,15])math(String(k),X(k),793,27,sub)
 const n=i<3?count:i===3?10:i===4?11:Math.floor(1/eps)+1
 if(i>=3){
  const [x,y]=point(n)
  mark(x,y,white,8)
  const left=i===3?n+.5:n-.5
  line(X(left),367,X(left),731,sub,2,[6,8])
 }
 const label=i<=1?'n = '+n:i===2?'Abstand zur Null':i===3?'n = 10    ·    Rand':i===4?'n ≥ 11    ·    innen':'ε = '+num(eps,3)
 math(label,362,307,34,i===3?d:white)
}
function vielfach(p){
 const {a,b,d,white,sub,axis,math,line,mark,arrow,box,plot,text,layer,i,u,t}=p
 const P=(x,y)=>[278+97*x,630-y*63],f=x=>(x+1)*(x-2)**2
 for(let x=-2;x<=3;x++)line(...P(x,-2),...P(x,4.8),'#fff2',1)
 for(let y=-2;y<=4;y++)line(...P(-2,y),...P(3.47,y),'#fff2',1)
 arrow(...P(-2,0),...P(3.6,0),sub,2,14);arrow(...P(0,-2),...P(0,5),sub,2,14)
 math('x',640,659,28,sub);math('p',244,327,28,sub)
 const z=ramp(u,.025,.94)
 plot(x=>P(x,f(x)),-1.19,3.05,181,a,7,i===0?z:1)
 for(let [x,c] of [[-1,d],[2,b]]){
  layer(i===0?ramp(z,x<0?.08:.75,x<0?.17:.87):1,()=>{
    mark(...P(x,0),c)
    math(x===2?'2':'−1',P(x,0)[0]+(x<0?27:0),676,30,c)
  })
 }
 if(i===2||i===3||i===4){
  const x=i===2?lerp(-1.18,-.58,z):lerp(1,3,z)
  line(...P(x,0),...P(x,f(x)),white,2,[5,6])
  mark(...P(x,f(x)),white)
 }
 const note=['Zwei verschiedene Nullstellen','−1 und 2','−     →     0     →     +','+     →     0     →     +','(1, 2)         (3, 4)','einfach + doppelt'][i]
 math(note,360,807,35,i===2?d:i>2?b:white)
}
module.exports={paare,windschief,frei,folge,vielfach}
