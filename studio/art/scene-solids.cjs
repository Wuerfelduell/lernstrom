const {pi,tau,lerp,ease,ramp,sat,num}=require('./paint.cjs')
function dichte(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 const f=ramp(u,.06,.65),k=i===4?1-.5*f:i>4?.5:1
 grid()
 const tilt=(i===0?f:1)*.153*(2*k-1)
 const center=623
 pathLine([[306,755],[360,center],[414,755]],sub,3,[],true,ink)
 box(265,748,190,20,9,sub+'7d')
 const dx=177*Math.cos(tilt),dy=177*Math.sin(tilt)
 line(360-dx,center-dy,360+dx,center+dy,white,10)
 for(let n=0;n<2;n++){
  const co=n?b:a,x=360+(n?dx:-dx),y=center+(n?dy:-dy)
  const h=161*(n?k:1)
  box(x-110,y-20,220,16,6,sub)
  box(x-81,y-22-h,162,h,10,co+'28',co,3)
  const count=n?8:4
  for(let j=0;j<count;j++){
    const cy=y-22-(j+.5)*161/count
    const alpha=sat((h-((j+.5)*161/count))/7)
    layer(alpha,()=>{for(let m=0;m<6;m++)dot(x-62.5+25*m,cy,6,co)})
  }
  if(i>=2+n){
   text(num(n?600*k:300,0)+' g',x,y-58-h,34,white)
  }
  math(num(n?100*k:100,0)+' cm³',x,y+48,30,co)
 }
 mark(360,center,d,10)
 if(i===1){
  text('3 g/cm³',177,313,32,a);text('6 g/cm³',543,313,32,b)
 }else text(['Gleiches Volumen','','Erster Block','Doppelte Masse','Volumen halbieren','Gleiche Masse'][i],360,305,32,d)
}
function koerner(p){
 const {c,a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 grid()
 const C=[355,539],boundaries=[[259,322],[635,530],[228,733]]
 const ps=[[[85,322],boundaries[0],C,boundaries[2],[85,733]],[boundaries[0],[635,322],boundaries[1],C],[C,boundaries[1],[635,733],boundaries[2]]]
 const marks=[[193,525],[471,412],[450,633]]
 const colors=[a,b,d]
 const f=ramp(u,.04,.69)
 const angles=[0,-.48,.57]
 for(let j=0;j<3;j++){
   const selected=i===0||i>3||i===j+1
   const co=colors[j],points=ps[j]
   layer(selected?1:.28,()=>{
     c.save()
     c.beginPath();c.moveTo(...points[0]);points.slice(1).forEach(pt=>c.lineTo(...pt))
     c.closePath();c.clip()
     box(85,322,550,411,0,ink)
     if(i!==0)box(85,322,550,411,0,co+'12')
     at(...marks[j],()=>{
       for(let r=-16;r<=16;r++)for(let m=-9;m<=9;m++){
        dot(r*29,m*29,5.5,i===0?white:co)
       }
       if(i===j+1){
         const x=lerp(-82,82,f)
         line(-82,0,x,0,white,3)
         mark(x,0,white)
       }
     },angles[j])
     c.restore()
   })
 }
 box(85,322,550,411,2,null,sub,2)
 if(i>=4)for(let [n,e] of boundaries.entries()){
   const k=i===5?1:ramp(u,.16*n,.16*n+.36)
   line(...C,lerp(C[0],e[0],k),lerp(C[1],e[1],k),ink,11)
   line(...C,lerp(C[0],e[0],k),lerp(C[1],e[1],k),white,3.8)
 }
 if(i===5){arc(...C,25+8*Math.sin(t*4),0,tau,d,3);mark(...C,d,10)}
 text(['Finde die drei Bereiche','Waagrechte Reihen','Neue Orientierung','Noch einmal gedreht','Drei Korngrenzen','Dreifachstelle'][i],360,797,32,i>0&&i<4?colors[i-1]:white)
}
function bleibend(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 grid()
 const f=ramp(u,.03,.77)
 const e=i===0?0:i===1?5*f:i===2?5-2*f:3
 const w=308+e*16
 const X=x=>139+81*x,Y=y=>704-69*y
 const load=v=>v<1.6?v*2:3.2+.8*(v-1.6)/3.4
 box(112,308,70,91,12,sub+'30',sub,2)
  box(153+w,308,70,91,12,sub+'30',sub,2)
 box(169,335,w,38,5,a+'46',a,2.4)
 for(let k=1;k<10;k++)line(169+w*k/10,337,169+w*k/10,350,a,2)
 text(num(100+e,1)+' mm',360,291,28,a)
 arrow(101,704,631,704,sub,2.4,11);arrow(139,742,139,407,sub,2.4,11)
 math('σ',101,432,34,white);math('ε',636,739,32,white)
 for(let j=0;j<=5;j++)math(j+'%',X(j),742,24,sub)
 for(let j=1;j<=4;j++)line(139,Y(j),585,Y(j),sub+'30',1.4)
 if(i===0){mark(X(0),Y(0),a);text('Unbelastete Probe',360,807,30,a);return}
 const hi=i===1?e:5
 p.plot(q=>[X(q),Y(load(q))],0,hi,66,a,5)
 if(i>=2){
   line(X(5),Y(4),X(e),Y(2*(e-3)),b,6)
   line(X(5),Y(4),X(5),Y(0),sub,2,[7,7])
 }
 mark(X(e),Y(i===1?load(e):2*(e-3)),i===1?a:b,9)
 if(i>=3)line(X(0),Y(0),X(3),Y(0),d,7)
 if(i>=4)line(X(3),Y(0),X(5),Y(0),b,7)
 if(i<4)text(['','Gesamtdehnung','Entlastung','3 % bleiben'][i],360,806,31,i===3?d:sub)
 else{
   text('3 % plastisch',229,805,28,d)
   text('2 % elastisch',501,805,28,b)
 }
}
function verbund(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 const f=ramp(u,.03,.69)
 grid()
 const width=342+52*(i===0?0:i===1?f:1),x=360-width/2
 const fibre=[1,3,6,8]
 for(let j=0;j<10;j++){
   const F=fibre.includes(j),co=F?a:b
   const y=347+23*j
   layer(i===3&&!F||i===4&&F?.25:1,()=>{
    box(x,y,width,20,3,co+'40',co,1.8)
    if(F)line(x+6,y+10,x+width-6,y+10,co,3)
   })
 }
 for(let s of [-1,1]){
   const X=360+s*width/2
   line(X,331,X,585,white,4)
   if(i>=1)arrow(X,460,X+81*s,460,d,6,18)
   layer(i===1?.8:0,()=>line(360+171*s,331,360+171*s,585,sub,2,[7,6]))
 }
 text(i===0?'10 gleich große Anteile':'Zug entlang der Fasern',360,293,28,white)
 text(i<2?'Fasern 40 %':'Fasern 100 GPa',201,639,30,a)
 text(i<2?'Matrix 60 %':'Matrix 5 GPa',512,639,30,b)
 if(i>=3){
  const n=445*40/43*(i===3?f:1),m=445*3/43*(i===4?f:i===5?1:0)
  if(n>0)box(138,701,n,33,6,a)
  if(m>0)box(138+n,701,m,33,5,b)
  text(['','','','40 GPa','40 + 3 GPa','43 GPa'][i],360,787,34,d)
 }else{
  box(138,710,178,33,5,a);box(316,710,267,33,5,b)
  text('Volumenanteile',360,785,28,sub)
 }
}
function stab(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 grid()
 const f=ramp(u,.03,.73)
 const q=i===0?0:i===1?f:1
 for(let j=0;j<2;j++){
   const co=j?b:a,x=132,y=413+j*221,n=4*(j+1),len=n*(44+q*7)
   box(x-36,y-63,36,126,5,sub+'44',sub)
   for(let h=0;h<5;h++)line(x-36,y-34+h*22,x,y-60+h*22,sub,2)
   box(x,y-30,len,60,4,co+'41',co,3)
   for(let k=1;k<=n;k++){
     line(x+44*k,y-28,x+44*k,y+28,sub+'67',1.8,[4,5])
     line(x+len*k/n,y-28,x+len*k/n,y+28,co,3)
   }
   if(i>=1){
     arrow(x+len+4,y,x+len+92,y,d,6,17,q)
     math('F',x+len+63,y-35,31,d)
   }
   if(i>=3){
     const x0=x+44*n,x1=x+len
     line(x0,y+35,x0,y+86,sub,2)
     line(x1,y+35,x1,y+86,sub,2)
     line(x0,y+65,x1,y+65,co,6)
     math(j?'2 ΔL':'ΔL',x0-67,y+65,32,co)
   }
   math(j?'2 L':'L',x+22*n,y-67,34,white)
 }
 text(['Ausgangslängen','Gleiche Kräfte','Gleiche Dehnung','Doppelter Weg','k = F / ΔL','k₂ = k₁ / 2'][i],360,793,32,i>3?d:white)
}
module.exports={dichte,koerner,bleibend,verbund,stab}
