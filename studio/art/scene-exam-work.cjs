const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function linearkombi(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 const f=ramp(u,.03,.69),x=238,y=490,R=62
 const P=(m,n)=>[x+m*R,y-n*R]
 for(let j=-2;j<=6;j++)line(...P(j,3.02),...P(j,-4.4),sub+'3c',1)
 for(let j=-4;j<=3;j++)line(...P(-2.2,j),...P(6.23,j),sub+'3c',1)
 arrow(...P(-2.2,0),...P(6.42,0),sub,2.4,11);arrow(...P(0,-4.5),...P(0,3.29),sub,2.4,11)
 for(let j of [1,2,3,4,5])math(j,P(j,0)[0],y+22,23,sub)
 for(let j of [-4,-2,2])math(num(j,0),x-30,P(0,j)[1],23,sub)
 const q=i===0?1:i===1?1+f:2
 arrow(...P(0,0),...P(2*q,q),a,6,16,i===0?f:1)
 if(i===1)mark(...P(2,1),a,5)
 math(i===0?'a':'2a',P(2*q,q)[0]+28,P(2*q,q)[1]-21,32,a)
 if(i===0){arrow(...P(0,0),...P(1,2),b,6,16,f);math('b',286,330,31,b)}
 if(i>=2){
   const h=i===2?-3*f:-3
   arrow(...P(4,2),...P(4+h,2+2*h),b,6,16,i===3?f:1)
   if(i===2){
     arrow(...P(0,0),...P(1,2),b,4,15)
     math('−3b',520,433,32,b)
   }else{
    math('−3b',484,582,34,b)
    if(i===3)for(let k=1;k<=2;k++)if(3*f>=k)mark(...P(4-k,2-2*k),b,5)
   }
 }
 if(i>=4){
   layer(.89,()=>pathLine([P(0,0),P(0,-4),P(1,-4)],d,3,[6,6]))
   arrow(...P(0,0),...P(1,-4),d,7,18,i===4?f:1)
   mark(...P(1,-4),d,6)
   math(i===4?'(1, −4)':'√17',i===4?406:364,742,33,d)
   if(i===5){math('4',167,614,36,d);math('1',268,789,30,d)}
 }
 dot(...P(0,0),6,white)
}
function quotientpolar(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 const x=343,y=621,R=52
 const P=(r,q)=>[x+r*R*Math.cos(q*pi/180),y-r*R*Math.sin(q*pi/180)]
 const f=ramp(u,.05,.79)
 grid()
 arrow(70,y,649,y,sub,2.3,12);arrow(x,726,x,275,sub,2.3,12)
 text('Re',606,655,26,sub);text('Im',307,303,26,sub)
 for(const j of [2,3,6])arc(x,y,R*j,-pi*.985,-.037,sub+'47',1.8,false,[6,7])
 const r=i===0?6:i===1?6-3*f:i===5?3+3*f:3
 const ang=i<2?120:i===2?120-30*f:i===5?90+30*f:90
 layer(i>=1?.41:1,()=>{arrow(x,y,...P(6,120),a,5,16,i===0?f:1);math('6',158,325,35,a)})
 arrow(x,y,...P(2,30),b,5,15,i===0?f:1);math('2',459,556,33,b)
 arc(x,y,69,-pi/6,0,b,3)
 if(i>=1){
   arrow(x,y,...P(r,ang),d,7,20)
   arc(x,y,132,-ang*pi/180,0,d,3)
   if(i>=2){
     arc(x,y,186,-120*pi/180,-ang*pi/180,white,3)
     if(i!==5)math('−30°',219,433,32,white)
   }
   math((i===4?'3i':num(r,1)),P(r,ang)[0]+36,P(r,ang)[1]-17,34,d)
 }
 if(i===4)pathLine([[x+25,y],[x+25,y-25],[x,y-25]],d,3)
 math(i===0?'120°     und     30°':i===1?'6 : 2':i<5?'120° − 30° = 90°':'90° + 30° = 120°',360,785,36,i===0?white:d)
}
function sinspitze(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,plot,i,u,t}=p
 const f=ramp(u,.04,.71),X=q=>103+496*q,Y=v=>511-72*v
 const m=i===0?2:i===1?1:i===2?1+f:2
 const b0=i===0?-1:i<3?0:i===3?-f:-1
 const h=q=>m*Math.sin(q*tau)+b0,P=q=>[X(q),Y(h(q))]
 for(let j=-3;j<=2;j++){
   line(99,Y(j),623,Y(j),sub+'43',1.5)
   math(num(j,0),67,Y(j),25,sub)
 }
 for(let q of [.25,.5,.75,1])line(X(q),329,X(q),744,sub+'42',1.6)
 arrow(89,Y(0),636,Y(0),sub,2.7,11);arrow(X(0),749,X(0),324,sub,2.7,11)
 line(X(0),Y(b0),X(1),Y(b0),b,2.5,[9,8])
 for(let v of [m+b0,b0-m])line(X(0),Y(v),X(1),Y(v),d,2.4,[5,6])
 plot(P,0,1,146,a,6,i===0?f:1,true)
 for(let [j,label] of ['π/4','π/2','3π/4','π'].entries())math(label,X(.25*(j+1)),783,28,sub)
 if(i<4)mark(...P(f),a,7)
 else {
  const x=i===4?f*.25:.25+.5*f
  mark(...P(.25),d,7);mark(...P(x),d,8)
  line(X(x),Y(h(x)),X(x),Y(0),d,4)
  if(i===5)mark(...P(.75),d,7)
 }
 text(i<3?'Amplitude  '+num(m,1):i===3?'Mittellinie  '+num(b0,1):i===4?'Hochpunkt (π/4, 1)':'Tiefpunkt (3π/4, −3)',360,297,29,i<3?a:i===3?b:d)
}
function linsolve(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 const f=ramp(u,.03,.69)
 grid()
 const matrix=(x,y,n,m,scale=1,co=b)=>at(x,y,()=>{
   pathLine([[-115,-79],[-137,-79],[-137,79],[-115,79]],white,3)
   pathLine([[115,-79],[137,-79],[137,79],[115,79]],white,3)
   line(44,-77,44,77,sub,2.4,[6,7])
   for(let j=0;j<3;j++){
    math(n[j],-91+j*91,-37,43,j===2?d:white)
    math(m[j],-91+j*91,37,43,j===2?d:co)
   }
 },0,scale)
 if(i===0){
   math('x + y = 4',360,391,56,a)
   arrow(360,450,360,573,d,5,16,f)
   layer(f,()=>{math('× 2',438,510,37,d);math('2x + 2y = 8',360,638,56,b)})
 }else if(i===5){
   for(let j=0;j<2;j++){
    const x=207+j*306
    layer(j?f:1,()=>{
      text(j?'rechts 9':'rechts 8',x,320,29,j?d:b)
      matrix(x,438,[1,1,4],[2,2,8+j],.9,j?d:b)
      arrow(x,543,x,582,j?d:b,5,14)
      matrix(x,676,[1,1,j?0:4],[0,0,j],.9,j?d:b)
      math(j?'0 = 1':'0 = 0',x,800,37,j?d:b)
    })
   }
 }else if(i===4){
   const X=z=>186+87*z,Y=z=>714-87*z
   const v=4*f
   arrow(124,714,617,714,sub,2.5,12);arrow(186,743,186,302,sub,2.5,12)
   line(X(-.55),Y(4.55),X(4.55),Y(-.55),a,5)
   const x=X(4-v),y=Y(v)
   pathLine([[x,714],[x,y],[186,y]],b,3,[4,6])
   mark(x,y,d,9)
   math('('+num(4-v,1)+' ; '+num(v,1)+')',476,352,35,d)
   math('x',610,751,30,sub);math('y',140,327,30,sub)
   text('Eine ganze Gerade',360,805,30,a)
 }else{
   text(i===1?'Zeilen der Matrix':'Reduzierte Form',360,319,31,sub)
   const m=i===1||i===2&&f<.53?[2,2,8]:[0,0,0]
   if(i===2)box(177,515,366,95,16,b+'13',b+'75',2)
   layer(i===2?.35+.65*sat(Math.abs(f-.53)*6):1,()=>matrix(360,512,[1,1,4],m,1.36))
   if(i===1){
     arrow(567,410,522,464,d,4,13,f)
     text('Rechte Seite',482,733,31,d)
   }else if(i===2){
     math('Z₂  −  2 Z₁',360,744,41,a)
   }else{
     box(186,515,348,96,16,b+'13',b,2)
     math('0 = 0',360,728,49,b)
     text('Keine neue Bedingung',360,798,27,sub)
   }
 }
}
function regel(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 const f=ramp(u,.01,.74)
 grid()
 const boxText=(s,x,y,co,w=230)=>{
   box(x-w/2,y-42,w,84,21,ink,co,2.5)
   math(s,x,y,41,co,w-26)
 }
 if(i===0){
   const X=q=>360+66*q,Y=q=>719-34*q
   arrow(79,Y(0),636,Y(0),sub,2.5,12);arrow(360,756,360,302,sub,2.5,12)
   line(X(-4),Y(9),X(4),Y(9),d,4)
   p.plot(q=>[X(q),Y(q*q)],-3.49,3.49,111,a,5,f,true)
   for(let sign of [-1,1])layer(ramp(u,sign<0?.16:.55,sign<0?.35:.85),()=>{
    line(X(sign*3),Y(9),X(sign*3),Y(0),b,3,[8,5])
    mark(X(3*sign),Y(9),d)
    math(num(3*sign,0),X(3*sign),766,37,d)
   })
   math('9',87,Y(9)-31,33,d)
   return
 }
 const head=i===1?'Lösungen':i===2?'sol':'2 x + 1'
 boxText(head,360,348,white,300)
 for(let j=0;j<2;j++){
   const x=212+j*296,co=j?b:a
   layer(i===1?ramp(u,.19*j,.19*j+.4):1,()=>{
     arrow(360+(j?48:-48),407,x,478,co,4,15)
     boxText(j?'x → 3':'x → −3',x,539,co)
     if(i>=3)layer(i===4&&j===1?.26:1,()=>{
       const h=i===3?f:i===4&&!j?f:i===5&&j?f:1
       arrow(x,600,x,654,co,4,14,h)
       if(i===3)math(j?'2 · 3 + 1':'2 · (−3) + 1',x,720,33,co)
       else if(i===5||!j)layer(h,()=>boxText(j?'7':'−5',x,726,co,143))
     })
   })
 }
 if(i<=2)text(i===1?'Zwei Möglichkeiten':'Beide Regeln speichern',360,733,32,d)
}
module.exports={linearkombi,quotientpolar,sinspitze,linsolve,regel}
