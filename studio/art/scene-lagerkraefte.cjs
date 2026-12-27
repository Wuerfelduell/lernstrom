const {pi,tau,lerp,ease,ramp,sat,num}=require('./paint.cjs')
function disziplin({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 const f=ramp(u,.02,.72),p=i===0||i===1?0:f
 const T=2*p,x=181+346*p*p,Y=573
 const subject=['Mechanik','Statik','Kinematik','Kinematik','Kinetik','Kinetik'][i]
 text(subject,360,331,41,a)
 line(57,Y+67,666,Y+67,sub,4)
 for(let k=0;k<=4;k++){
   let x0=181+86.5*k
   line(x0,640,x0,652,sub,2)
   if(i!==1)math(k,x0,681,27,sub)
 }
 box(x-68,Y-66,136,82,17,a+'25',a,4)
 math('3 kg',x,Y-26,32,white)
 for(let n of [-43,43]){
   dot(x+n,Y+43,23,ink);arc(x+n,Y+43,23,0,tau,b,4)
   const theta=(x-181)/23
   line(x+n,Y+43,x+n+19*Math.cos(theta),Y+43+19*Math.sin(theta),b,4)
   dot(x+n,Y+43,5,white)
 }
 if(i===1){
   arrow(x,402,x,497,d,6,16,f)
   for(let dx of [-43,43])arrow(x+dx,688,x+dx,640,b,5,13,f)
   math('G',x+34,434,34,d);math('N₁ + N₂ = G',447,525,44,b)
   text('Wagen in Ruhe',360,772,32,white)
 }else if(i>1){
   if(i===2||i===3){
     arrow(x-60,447,x-60+162*p,447,b,5,16)
     math('v = '+num(2*T,2)+' m/s',360,770,38,b)
     math('t = '+num(T,2)+' s',360,392,29,sub)
   }else{
     arrow(x-61,433,x+85,433,b,5,16);math('a',x+6,396,32,b)
     arrow(x+67,Y-24,x+131,Y-24,d,6,17)
     math('F',x+105,Y-68,35,d)
     math(i===4?'a = 2 m/s²':'F = 6 N',360,770,40,white)
   }
 }else{
   ;['Gleichgewicht','Bewegung','Kräfte'].forEach((word,n)=>layer(sat(f*3-n),()=>text(word,468,457+62*n,30,[a,b,d][n])))
 }
}
function umlenken({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 const h=ramp(u,.03,.69),x=402,y=517,r=131,L=197
 const p=i>=4?(i===4?ramp(u,.01,.46):1):0
 layer(1-p*.9,()=>{
   dot(x,y,r,ink);dot(x,y,r-7,a+'18')
   arc(x,y,r-10,0,tau,sub,4)
   for(let k=0;k<6;k++){
     let theta=k*pi/3+pi/12
     line(x+24*Math.cos(theta),y+24*Math.sin(theta),x+(r-14)*Math.cos(theta),y+(r-14)*Math.sin(theta),sub+'9b',7)
   }
   line(89,y-r,x,y-r,white,7);arc(x,y,r,-pi/2,0,white,7)
   line(x+r,y,x+r,797,white,7)
   arc(x,y,25,0,tau,a,5);dot(x,y,11,a)
 })
 const A=[x,y-(1-p)*r],B=[x+(1-p)*r-p*L,y]
 if(i===0)text('Reibungsfreie Rolle',360,303,32,white)
 if(i===1)text('Gleiche Seilspannung',360,303,32,a)
 if(i!==3||p){
   arrow(...A,A[0]-L,A[1],a,7,21,i===0?h:1)
   math('50 N',A[0]-L/2,A[1]-44,33,a)
 }
 if(i!==2){
   arrow(...B,B[0],B[1]+L,b,7,21,i===0?h:1)
   math('50 N',B[0]+(p>0.5?-60:59),B[1]+L/2,31,b)
 }
 if(i>=4){
   let m=i===4?ramp(u,.48,.78):1
   arrow(x,y,x-L,y+L,d,7,21,m)
   pathLine([[x-L+22,y],[x-L+22,y+22],[x-L,y+22]],white,3)
   if(i===5){
     arrow(x,y,x+L,y-L,b,7,21,h)
     text('Lager',491,342,28,b)
     math('−R',579,432,33,b)
   }
   mark(x,y,white,6);math('R',344,653,38,d)
   math(i===4?'S₁ + S₂ = R':'R + (−R) = 0',360,780,36,white)
 }
}
function paar({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 const h=ramp(u,.03,.68),x=i<4?195:i===4?195+165*h:360
 for(const X of [195,525])line(X,337,X,737,sub,2,[7,7])
 box(111,477,498,116,22,a+'25',a,3)
 for(let k=0;k<2;k++){
   const X=195+330*k,sign=k?1:-1
   arrow(X,535,X,535+sign*181,b,8,21,i===0?h:1)
   dot(X,535,9,b)
   math('20 N',X+(k?65:-65),535+sign*103,32,b)
 }
 if(i===0||i===1){
   const angle=-2.56+(i===0?h:1)*2.1
   arc(360,535,95,-2.56,angle,d,5)
   const p=v=>[360+95*Math.cos(v),535+95*Math.sin(v)]
   arrow(...p(angle-.22),...p(angle),d,5,17)
   text(i?'Drehwirkung bleibt':'Kräftepaar',360,780,32,d)
 }else{
   line(195,309,525,309,a,3)
   for(const X of [195,525])line(X,297,X,321,a,3)
   math('30 cm',360,279,30,a)
   layer(i===2?h:1,()=>{dot(x,535,16,ink);arc(x,535,16,0,tau,d,4);dot(x,535,6,d)})
   if(i>=4){
     line(360,469,360,603,d,2,[4,6])
     math(num((x-195)/11,1)+' cm',275,495,28,white)
     math(num((525-x)/11,1)+' cm',445,572,28,white)
   }
   math(['','','d = 0,30 m','20 · 0,30 = 6','0,15 m je Hebelarm','M = −3 − 3'][i],358,788,36,d)
 }
}
function lager({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine,at}){
 grid()
 const f=ramp(u,.02,.72),P=135,Q=556,Y=490
 const X=i===5?74*f:i===0?50*Math.sin(f*tau):0
 const H=i===0?-33*Math.sin(f*pi):0,theta=i===1?-.22*Math.sin(f*pi):i===0?-.11*Math.sin(f*tau):0
 function base(x,roller,col){
   pathLine([[x,Y],[x-39,Y+54],[x+39,Y+54]],col,4,[],true,ink)
   if(roller)for(let k=-1;k<=1;k++){dot(x+27*k,Y+68,12,ink);arc(x+27*k,Y+68,12,0,tau,col,3)}
   const z=Y+(roller?83:57)
   line(x-61,z,x+61,z,sub,4)
   for(let j=-54;j<60;j+=15)line(x+j,z,x+j-10,z+12,sub,2)
 }
 at(P+X,Y+H,()=>{
   box(-50,-22,518,44,10,ink,a,3)
   line(-37,0,456,0,a+'7f',3,[9,8])
 },theta)
 if(i===0){
   arrow(291,386,457,386,b,5,16);arrow(227,637,227,545,d,5,16)
   arc(484,558,79,.16,2.4,white,4)
   arrow(434,621,423,610,white,5,13)
   text('Verschieben und drehen',360,765,34,white)
   return
 }
 const xs=i<2?[P]:i>=4?[P,345,Q]:[P,Q]
 xs.forEach((v,j)=>{
   const x0=v+X,col=i<4&&!j?b:d
   base(x0,i>=4||j>0,col)
   mark(x0,Y,col,7)
   arrow(x0,Y-9,x0,353,col,6,16)
   math(i>=4?['Aᵧ','Bᵧ','Cᵧ'][j]:j?'Bᵧ':'Aᵧ',x0,313,32,col)
 })
 if(i<4){
   arrow(P,Y,P+110,Y,b,6,16)
   math('Aₓ',P+91,Y+44,32,b)
 }else if(i===5)arrow(257,678,481,678,a,6,17,f)
 if(i===3){
   math('Aₓ       Aᵧ       Bᵧ',360,688,38,white)
   line(166,724,554,724,a,3)
 }
 text(['','Drehung um A ist frei','Zwei Kräfte links, eine rechts','Statisch bestimmt','Alle drei zeigen nach oben','Seitlich verschieblich'][i],360,781,30,white)
}
function gelenk({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 const h=ramp(u,.04,.69),off=i<2?0:i===2?132*h:i===5?132*(1-ramp(u,.55,.88)):132
 const Y=553,L=360-off,R=360+off
 if(i<=1)layer(i===1?h:.4,()=>pathLine([[98,409],[622,409],[622,685],[98,685]],sub,3,[10,7],true,a+'0a'))
 for(let j=0;j<2;j++){
   const X=j?R:L,dir=j?1:-1,col=j?b:a
   box(X-(j?0:161),Y-32,161,64,15,ink,col,4)
   text(j?'B':'A',X+dir*94,Y,34,col)
   mark(X,Y,col,14)
 }
 if(i<3){
   text(['Verbindung','Gemeinsame Grenze','Getrennte Körper'][i],360,335,33,white)
   if(i===2)line(360,402,360,697,d,3,[8,7])
 }else{
   const p=i===5?1-ramp(u,.55,.88):1
   for(let j=0;j<=(i===3?0:1);j++){
     const x=j?R:L,sign=j?-1:1,ex=x+sign*114,ey=Y-sign*152,col=j?b:a
     const f=(i===3+j?h:1)*p
     layer(p,()=>{
       arrow(x,Y,ex,Y,col,4,14,f);arrow(ex,Y,ex,ey,col,4,14,f)
       arrow(x,Y,ex,ey,d,6,19,f)
       math(j?'−30':'30',x+sign*54,Y+sign*35,29,col)
       math(j?'−40':'40',ex+sign*42,477+152*j,29,col)
     })
   }
   math(i===3?'F auf A':i===4?'F auf A = −F auf B':'50 N je Teil',360,315,38,white)
 }
 text(['Ideales Gelenk','Innere Kräfte','Zwei Freikörperbilder','Rechts und aufwärts','Links und abwärts','Innere Summe gleich null'][i],360,786,31,i>2?d:sub)
}
module.exports={disziplin,umlenken,paar,lager,gelenk}
