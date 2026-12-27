const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function partiell(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 const f=ramp(u,.03,.66)
 grid()
 const tile=(x,y,msg,c,w=181)=>{
  box(x-w/2,y-46,w,92,18,ink,c,3)
  math(msg,x,y,49,c,w-18)
 }
 if(i<2){
   math(i===0?'∫ t · eᵗ dt':'∫ u v′ dt',360,372,56,white)
   arrow(360,431,360,496,d,5,16,f)
   layer(f,()=>{
    text(i===0?'Produktregel':'Produktregel integrieren',360,550,33,d)
    math(i===0?'(uv)′ = u′v + uv′':'uv = ∫ u′v dt + ∫ u v′ dt',360,654,49,white)
    line(134,716,586,716,d,3)
   })
   return
 }
 if(i<5){
   const top=395,btm=586
   tile(209,top,'u = t',a)
   tile(511,top,'v′ = eᵗ',b)
   for(let j=0;j<2;j++){
    const x=209+j*302,col=j?b:a,k=i===2+j?f:i>2+j?1:0
    arrow(x,456,x,526,col,5,15,k)
    layer(k,()=>tile(x,btm,j?'v = eᵗ':'u′ = 1',col))
   }
   if(i===4){
     line(307,419,409,557,d,4,[8,7])
     line(309,586,411,586,d,4,[8,7])
     layer(f,()=>math('t eᵗ  −  ∫ 1 · eᵗ dt',360,765,52,d))
   }else text(i===2?'Links ableiten':'Rechts integrieren',360,754,32,i===2?a:b)
   return
 }
 const check=i===6
 text(check?'Ableitungsprobe':'Gemeinsamer Faktor',360,319,31,sub)
 if(check){
   math('eᵗ + t eᵗ − eᵗ',360,460,62,white)
   layer(f,()=>{
     line(181,480,250,426,a,5);line(465,480,539,426,a,5)
     arrow(360,539,360,618,d,6,16)
     tile(360,699,'t eᵗ',d,220)
   })
 }else{
   math('t eᵗ − eᵗ + C',360,455,61,white)
   arrow(360,512,360,589,b,5,16,f)
   layer(f,()=>tile(360,678,'(t − 1) eᵗ + C',b,397))
 }
}
function trapez(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,plot,i,u,t}=p
 grid()
 const X=n=>133+222*n,Y=v=>709-v*89,P=n=>[X(n),Y(n*n)]
 const f=ramp(u,.03,.74)
 const n=i<3?1:i<6?2:4
 arrow(93,Y(0),636,Y(0),sub,2.4,11);arrow(X(0),748,X(0),297,sub,2.4,11)
 for(let j=0;j<=2;j++)math(j,X(j),746,27,sub)
 for(let j=1;j<=4;j++){line(X(0),Y(j),X(2),Y(j),sub+'30',1.5);math(j,96,Y(j),27,sub)}
 if(i>=1)for(let k=0;k<n;k++){
   const x0=2*k/n,x1=x0+2/n,co=k%2?d:b
   const v=i===1||i===3||i===6?ramp(u,.09*k,.39+.09*k):1
   const y0=x0*x0,y1=x1*x1
   layer(v,()=>{
     pathLine([[X(x0),Y(0)],P(x0),P(x1),[X(x1),Y(0)]],co,2,[],true,co+'23')
     line(...P(x0),...P(x1),co,5)
     if(i>=5){
       const gap=[P(x0),P(x1),...Array.from({length:31},(_,m)=>P(lerp(x1,x0,m/30)))]
       pathLine(gap,co,0,[],true,d+'c7')
     }
     if(i===4){
       const tx=X(x0+.72),ty=Y(k===0?.34:1.04)
       box(tx-28,ty-17,56,34,8,ink)
       math(k===0?'0,5':'2,5',tx,ty,27,white)
     }
   })
 }
 plot(P,0,2,75,a,5,i===0?f:1,true)
 for(let j=0;j<=n;j++)mark(...P(2*j/n),white,6)
 const notes=['Die Randpunkte','Eine Sehne','Höhe im Mittel 2','Eine neue Stützstelle','Zwei Teilflächen','Die Lücke zählt zu viel','Vier Teilflächen']
 text(notes[i],360,807,29,i<5?white:d)
}
function feld(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,plot,i,u,t}=p
 const x=360,y=529,S=63
 const f=ramp(u,.01,.81),rot=i===5?f*pi/2:i===6?pi/2:0
 const P=(u,v)=>[x+S*u,y-S*v]
 const vel=(h,k)=>[h*Math.cos(rot)-k*Math.sin(rot),h*Math.sin(rot)+k*Math.cos(rot)]
 grid()
 line(...P(-4.3,0),...P(4.3,0),sub+'64',2);line(...P(0,-3.6),...P(0,3.55),sub+'64',2)
 if(i<5)box(x-S*1.52,y-S*1.52,3.04*S,3.04*S,4,d+'0a',d,3)
 for(let k=-3;k<=3;k++)for(let h=-4;h<=4;h++){
   if(!h&&!k)continue
   const [dx,dy]=vel(h,k)
   const strong=i===2?k===0:i===3?h===0:true
   const col=(i===2||i===3)&&strong?d:i>4?b:a
   layer(strong?1:.27,()=>{
     arrow(...P(h,k),...P(h+.19*dx,k+.19*dy),col,3.4,10,i===0?f:1)
   })
 }
 mark(...P(0,0),white,4)
 for(let j=0;j<16;j++){
   const q=j*pi/8,phase=(.30*t+j*.19)%1
   const r=.68+2.35*phase
   const h=i<5?r*Math.cos(q):2.32*Math.cos(q+t*.77)
   const k=i<5?r*Math.sin(q):2.32*Math.sin(q+t*.77)
   layer(i>=5?(i===5?f:1):Math.sin(pi*phase),()=>dot(...P(h,k),4.3,white,true))
 }
 text(['Quelle','Netto nach außen','Horizontale Änderung','Vertikale Änderung','Divergenz 2','Drehung','Divergenz 0'][i],360,806,31,i>4?b:d)
}
function doppelintegral(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,plot,i,u,t}=p
 const f=ramp(u,.03,.87)
 const X=x=>151+129*x,Y=y=>710-129*y,P=(x,y)=>[X(x),Y(y)]
 grid()
 for(let n=0;n<4;n++){
   line(...P(n,0),...P(n,3),sub+'48',1.3);line(...P(0,n),...P(3,n),sub+'48',1.3)
   math(n,X(n),748,28,sub);if(n)math(n,110,Y(n),29,sub)
 }
 arrow(93,Y(0),636,Y(0),sub,2.4,11);arrow(X(0),735,X(0),283,sub,2.4,11)
 math('x',624,746,29,sub);math('y',112,282,29,sub)
 pathLine([P(0,0),P(0,3),P(3,0)],a,4,[],true,a+'1f')
 if(i>=1)line(...P(0,3),...P(3,0),d,5)
 if(i===1){
   mark(...P(3*f,3-3*f),d)
   math('y = 3 − x',496,366,38,d)
 }
 if(i>=2&&i<6){
   const q=i===2?3*f:i===3?lerp(.5,2.5,f):i===4?1:3*f
   const h=3-q
   if(i===5)pathLine([P(0,0),P(0,3),P(q,h),P(q,0)],a,0,[],true,a+'48')
   box(X(q)-9,Y(h),18,129*h,2,d+'80')
   arrow(...P(q,0),...P(q,h),i===4?white:d,5,14,i===4?f:1)
   mark(...P(q,h),d,6)
   line(...P(0,h),...P(q,h),sub,2,[7,6])
   math('x = '+num(q,1),495,351,33,white)
   if(i>=3)math('h = '+num(h,1),495,403,33,d)
 }
 if(i===6){
   layer(.55*f,()=>pathLine([P(0,3),P(3,3),P(3,0)],b,4,[],true,b+'50'))
   math('4,5',X(.94),Y(1),43,a)
   layer(f,()=>math('4,5',X(2.07),Y(2.03),43,b))
 }
 for(const v of [[0,0],[0,3],[3,0]])mark(...P(...v),a,6)
 text(['Dreieck D','Obere Kante','Breite 3','Höhe 3 − x','Erst nach y','Dann nach x','Halbes Quadrat'][i],360,807,30,white)
}
function plan(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,plot,i,u,t}=p
 const f=ramp(u,.04,.68),P={S:[103,640],A:[360,373],B:[360,558],Z:[617,640]}
 const edges=[['S','Z',11,0,0],['S','A',3,-15,-6],['S','B',8,0,0],['A','B',2,0,0],['A','Z',7,15,-6],['B','Z',4,0,0]]
 const route=[[0],[1,2],[1,3],[1,4],[1,3,5],[1,3,5]][i]
 grid()
 for(let [j,[s,z,w,ox,oy]] of edges.entries()){
   const [x,y]=P[s],[X,Y]=P[z],r=Math.hypot(X-x,Y-y),dx=(X-x)/r,dy=(Y-y)/r
   const from=[x+dx*39,y+dy*39],to=[X-dx*41,Y-dy*41]
   const n=route.indexOf(j),co=i===5?d:a
   arrow(...from,...to,sub+'7a',3,13)
   if(n>=0)arrow(...from,...to,co,6,16,i===5?1:sat(f*route.length-n))
   const tx=(x+X)/2+ox,ty=(y+Y)/2+oy
   box(tx-25,ty-22,50,44,12,ink,n>=0?co:sub+'44',2)
   math(w,tx,ty,30,n>=0?co:sub)
 }
 for(let [key,[x,y]] of Object.entries(P)){
   const active=route.some(j=>edges[j].slice(0,2).includes(key)),co=active?(i===5?d:a):sub
   dot(x,y,36,ink);arc(x,y,36,0,tau,co,3);text(key,x,y,32,co)
 }
 const card=(x,y,val,col)=>{box(x-72,y-23,144,46,16,col+'18',col,1.8);math(val+' min',x,y,28,col)}
 if(i>=1){
   card(360,296,3,a)
   card(360,723,i>=2?'B · 5':'B · 8',i>=2?a:sub)
 }
 card(575,723,i>=4?'Z · 9':i===3?'Z · 10':'Z · 11',i>3?d:white)
 text(['Direkt','Ab Start','B wird günstiger','Über A zum Ziel','Über A und B','S → A → B → Z'][i],360,797,32,i>3?d:white)
}
module.exports={partiell,trapez,feld,doppelintegral,plan}
