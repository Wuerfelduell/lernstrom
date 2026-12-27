const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
function mittelwert(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,i,u,t}=p
 const k=ramp(u,.04,.62),f=i===3?k:i===4?1-k:0
 const values=[2,3,4,5,i===0?6:i===1?6+k*20:26]
 const mean=values.reduce((sum,n)=>sum+n,0)/5
 const X=j=>150+105*j,Y=v=>679-12.5*v
 grid()
 text('Wartezeit in Minuten',267,336,29,sub)
 line(86,679,633,679,sub,3)
 if(i!==2){
   const y=Y(mean)
   line(72,y,647,y,white,2.5,[9,8])
   dot(78,y,7,white)
 }
 for(let j=0;j<5;j++){
   const h=lerp(values[j],mean,f)*(i===0?ease(2*u-.12*j):1)
   const hl=i>=4&&j===2,co=hl?d:j===4&&i<3?b:a
   box(X(j)-34,Y(h),68,679-Y(h),11,co+'50',co,3)
   box(X(j)-29,Y(h)-49,58,41,12,ink)
   text(num(h,0),X(j),Y(h)-28,30,co)
   dot(X(j),709,9,hl?d:sub)
   if(hl)arc(X(j),709,18,0,tau,d)
 }
 if(i===2){
   const j=Math.min(4,Math.floor(u*6))
   for(let z=0;z<=j;z++)dot(X(z),709,10,b,true)
   math(values.slice(0,j+1).join(' + ')+ ' = '+values.slice(0,j+1).reduce((s,n)=>s+n),360,783,35,b)
 }else if(i===4){
   arrow(360,804,360,737,d,4,14,k)
   text('2 links',208,779,29,sub);text('2 rechts',512,779,29,sub)
 }else{
   text('Mittelwert  '+num(mean,1),209,782,30,white)
   text('Median  4',512,782,30,d)
 }
}
function binomial(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,i,u,t,at}=p
 grid()
 const outcomes=['KKK','KKZ','KZK','KZZ','ZKK','ZKZ','ZZK','ZZZ']
 function coin(x,y,k,r){
   const co=k==='K'?a:b
   dot(x,y,r,co)
   arc(x,y,r*.84,0,tau,ink,2)
   text(k,x,y,r*1.05,ink,'center','display',700)
 }
 if(i===0){
   for(let j=0;j<3;j++){
     const x=176+j*184,q=ramp(u,.03+j*.11,.50+j*.12)
     const ang=q*tau*2
     at(x,544-92*Math.sin(q*pi),()=>{
       p.c.scale(1,Math.max(.06,Math.abs(Math.cos(ang))))
       coin(0,0,(j===2)!==(Math.cos(ang)<0)?'Z':'K',72)
     },.15*Math.sin(ang))
     text('Wurf '+(j+1),x,682,28,sub)
   }
   text('Genau zweimal Kopf?',360,310,36,white)
   return
 }
 const how=i===1?'Alle Folgen':i===5?'Mindestens zweimal Kopf':'Genau zweimal Kopf'
 text(how,360,306,30,white)
 outcomes.forEach((s,j)=>{
   const x=218+284*(j%2),y=404+102*Math.floor(j/2)
   const count=s.split('K').length-1
   const ok=count===2||(i===5&&count===3)
   const pos=[1,2,4,0].indexOf(j)
   const on=i===1||ok&&((i===2||i===4)?pos<=Math.floor(u*5):i===3?j===1:i===5?j!==0||u>.35:true)
   const co=j===0&&i===5?d:a
   layer((on?1:.22)*(i===1?ramp(u,.062*j,.062*j+.20):1),()=>{
    box(x-123,y-42,246,84,20,co+'0e',i===1?sub+'50':co,2.4)
    for(let k=0;k<3;k++)coin(x+(k-1)*74,y,s[k],29)
   })
 })
 math(['','8 · 1/8 = 1','3 Treffer','1/2 · 1/2 · 1/2','3/8 = 37,5 %','3/8 + 1/8 = 1/2'][i],360,799,36,i===5?d:a)
}
function bedingt(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,i,u,t}=p
 const blue='#74baff',purple='#de95ff',gold='#ffd978'
 const star=(x,y)=>pathLine(Array.from({length:10},(_,k)=>{
   const r=k%2?13:29,q=k*pi/5-pi/2
   return [x+r*Math.cos(q),y+r*Math.sin(q)]
 }),gold,1.5,[],true,gold)
 const focus=i===5?u<.48?3:4:i
 grid()
 text(['12 Karten','Mit Stern','Nur Blau','Stern unter Blau','Blau unter Stern'][focus],360,300,32,white)
 for(let j=0;j<12;j++){
   const x=162+(j%4)*132,y=422+128*Math.floor(j/4)
   const B=j<8,S=j<4||j===8||j===9,co=B?blue:purple
   const pool=focus<=1?true:focus<4?B:S
   const match=focus===1?S:focus>=3?B&&S:false
   const fade=ramp(u,0,.4)
   const ratio=focus===0?ramp(u,.04*j,.04*j+.21):pool?1:1-.88*(i===5?1:fade)
   layer(ratio,()=>{
     box(x-50,y-55,100,110,15,co+'3f',co,3)
     if(S)star(x,y)
     else arc(x,y,15,0,tau,co,3)
     if(match)layer(i===5?1:ramp(u,.03*j,.03*j+.32),()=>{
       box(x-55,y-60,110,120,18,null,gold,2)
     })
   })
 }
 const labels=['8 blau   ·   4 violett','6 von 12','8 von 12','4 von 8','4 von 6']
 math(labels[focus],360,794,38,focus>=3?gold:white)
}
function streuung(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,i,u,t}=p
 grid()
 const X=n=>360+(n-5)*68
 line(360,287,360,739,white+'7f',2,[5,6])
 for(let row=0;row<2;row++){
  const y=414+row*255,n=row?3:1,co=row?b:a
  const on=i===0||i===5||(i===1||i===3?row===0:row===1)
  layer(on?1:.43,()=>{
   text((row?'B':'A'),82,y,35,co)
   line(117,y,603,y,sub,2)
   for(let j=2;j<=8;j++){
    line(X(j),y-6,X(j),y+9,sub,2)
    math(j,X(j),y+37,28,sub)
   }
   const z=i===0?ramp(u,0,.52+row*.16):1
   const v=i===row+1?ramp(u,.04,.55):1
   for(let k of [-1,1]){
    const x=X(5+n*k*z)
    if(i>row){
     line(360,y,lerp(360,x,v),y,co,6)
     if(i<3||i===5)math(num(k*n,0),x,y-49,31,co)
     else{
       const side=n*31*(i===3+row?ramp(u,.02,.56):1)
       box(x-side/2,y-22-side,side,side,3,co+'4a',co,2)
       if(side>29)math(n*n,x,y-22-side/2,27,white)
     }
    }
    mark(x,y,co,9)
   }
   mark(360,y,white,8)
   math(i>=1&&i<5?'0':'5',360,y-52,30,white)
  })
 }
 text(['Gleicher Mittelwert','Abweichung in A','Abweichung in B','Varianz von A','Varianz von B','√9 = 3'][i],360,786,32,d)
}
function ecke(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,i,u,t,pathLine,clip}=p
 const X=x=>129+103*x,Y=y=>710-103*y,P=(x,y)=>[X(x),Y(y)]
 const z=ramp(u,.03,.62)
 if(i===0){
  for(let j=0;j<2;j++){
   const co=j===0?a:b,x=217+286*j
   box(x-115,338,230,358,28,co+'18',co,3)
   math(j===0?'x':'y',x,414,76,co)
   const count=3-j
   for(let h=0;h<count;h++){
    const r=26*ramp(u,.03+h*.08+j*.38,.17+h*.08+j*.38)
    if(r>0){dot(x+66*(h-(count-1)/2),529,r,co);arc(x+66*(h-(count-1)/2),529,r*.77,0,2*pi,ink,2)}
   }
   text(count+' Punkte',x,624,34,white)
  }
  text('pro Stück',360,777,28,sub)
  return
 }
 for(let j=0;j<=4;j++){
  line(...P(j,0),...P(j,3.55),sub+'48',1);math(j,X(j),750,28,sub)
  if(j>0&&j<=3){line(...P(0,j),...P(4.7,j),sub+'48',1);math(j,96,Y(j),28,sub)}
 }
 arrow(...P(-.2,0),...P(4.85,0),sub,2.5,12);math('x',632,750,31,white)
 arrow(...P(0,-.17),...P(0,3.86),sub,2.5,12);math('y',92,310,31,white)
 const cap=i===1?7:i===2?lerp(7,5,z):5
 const verts=[[0,0],[4,0],[4,cap-4],[cap-3,3],[0,3]]
 layer(i===1?z:1,()=>pathLine(verts.map(v=>P(...v)),a,4,[],true,a+'35'))
 if(i>=2){
  pathLine([P(cap-3,3),P(4,3),P(4,cap-4)],b,0,[],true,b+'29')
  clip(131,323,495,387,()=>line(...P(0,cap),...P(cap,0),b,5))
 }
 if(i>=4){
   const value=i===4?lerp(12,14,z):i===5?14:lerp(0,14,z)
   clip(128,317,510,395,()=>line(...P(0,value/2),...P(5,(value-15)/2),d,4,[10,7]))
 }
 if(i>=3)verts.forEach(([x,y],j)=>{
   const hot=j===2||j===3
   const show=i===3?hot:i===4?hot:i===5?!hot:j===2
   const co=i===3?b:j===2?d:hot?b:a
   const pos=[[39,-35],[-39,-35],[69,10],[45,-40],[44,34]][j]
   if(show){
    const val=i===3?'('+x+', '+y+')':3*x+2*y
    layer(ramp(u,0,.38),()=>math(val,X(x)+pos[0],Y(y)+pos[1],34,co))
   }
   mark(...P(x,y),show?co:sub,show?10:6)
 })
 text(['','Rechteck','Eine Ecke entfällt','Zwei Schnittpunkte','Neue Ecken','Übrige Ecken','Beste Ecke'][i],360,805,28,i>=4?d:a)
}
module.exports={mittelwert,binomial,bedingt,streuung,ecke}
