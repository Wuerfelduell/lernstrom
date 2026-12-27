const {pi,tau,lerp,ease,ramp,sat,num}=require('./paint.cjs')
function profil({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 const f=ramp(u,.02,.67),Y=k=>744-50*k
 let offset=i===0?0:i===1?98*f:i===2||i===3?98:i===4?98*(1-f):0
 box(210+offset,Y(8),300,100,6,b+'30',b,4)
 box(310-offset,Y(6),100,300,6,a+'30',a,4)
 line(86,Y(0),636,Y(0),sub,3)
 if(i===0){
   math('6 cm',360,301,33,b)
   math('2 cm',573,Y(7),32,b)
   math('6 cm',245,Y(3),32,a)
   math('2 cm',360,788,32,a)
   line(360,Y(0),360,Y(8),white,2,[7,7])
 }else if(i===1){
   math('12 cm²',360+offset,Y(7),34,b)
   math('12',360-offset,Y(3)-19,31,a);math('cm²',360-offset,Y(3)+18,29,a)
 }else{
   for(let j=0;j<(i===2?1:2);j++){
     const x=360+(j?offset:-offset),m=j?7:3,col=j?b:a
     const k=(i===j+2?f:1)*m,z=Y(k)
     let X=j?552:132
     line(X,Y(0),X,z,col,4)
     line(X-11,z,X+11,z,col,3);line(X-11,Y(0),X+11,Y(0),col,3)
     line(X,z,x,z,col,2,[8,7])
     math(num(k,1)+' cm',X+(j?53:-43),(Y(0)+z)/2,26,col,88)
     mark(x,z,col,8)
   }
   if(i===4)math('12 · 3 + 12 · 7',360,791,36,d)
   if(i===5){
     const y=Y(3+2*f)
     line(170,y,546,y,d,3,[7,7])
     mark(360,y,d,11);math('S',285,y-31,34,d)
     math('5 cm',360,788,36,d)
   }
 }
}
function steiner({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 let h=ramp(u,.04,.65),w=i<2?0:i===2?2*h:2
 const Y=537+75*w
 box(134,387,450,300,3,a+'22',a,4)
 if(i<2){
   math('b = 6 cm',358,340,34,a)
   line(608,387,608,687,sub,2)
   for(let y of [387,687])line(596,y,620,y,sub,2)
   math('h = 4',635,465,26,white,72)
 }else{
   line(76,537,634,537,b,3,[8,6])
   line(574,537,574,Y,d,3)
   for(let y of [537,Y])line(563,y,585,y,d,3)
   math('d = '+num(w,2),628,(537+Y)/2,25,d,90)
   math(i===2?'I = '+num(32+24*w*w,1)+' cm⁴':'A = 24 cm²',360,320,36,white)
 }
 arrow(83,Y,636,Y,i<2?b:d,5,16)
 mark(359,537,b,8)
 math('S',359,492,31,b)
 if(i<2)math(i===0?'Schwerpunktachse':'Iₛ = 32 cm⁴',360,780,36,white)
 if(i===2||i===3)math('d = '+num(w,2)+' cm',360,778,40,d)
 if(i>=4){
   let p=i===5?1:h
   box(114,756,121,39,7,b+'50',b,2)
   if(p>.02)box(239,756,363*p,39,7,d+'50',d,2)
   math('32',173,775,26,white)
   layer(p,()=>math('+ 96',417,775,26,white))
 }
}
function biegung({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 const h=ramp(u,.04,.57),p=i===0?h:1
 if(i<=2){
   const f=Math.max(.001,.49*p),R=232/f
   const P=(m,z)=>[360+(R-z)*Math.sin(f*m),529+58*p-2*R*Math.sin(f*m/2)**2-z*Math.cos(f*m)]
   const pts=Array.from({length:61},(_,j)=>P(j/30-1,64))
   const bot=Array.from({length:61},(_,j)=>P(1-j/30,-64))
   pathLine([...pts,...bot],sub,2,[],true,a+'14')
   for(let k=-4;k<=4;k++)line(...P(k/4,-64),...P(k/4,64),sub+'9b',2)
   pathLine(pts,d,7);pathLine(bot,b,7)
   text(i?'Oben kürzer':'Gleichmäßige Biegung',360,346,32,i?d:sub)
   if(i)text('Unten länger',360,763,32,b)
   if(i===2){plot(x=>P(x,0),-1,1,100,white,5,h);math('σ = 0',360,430,33,white)}
   return
 }
 const P=y=>[360-155*y,545-171*y]
 box(270,374,180,342,6,sub+'10',sub,2)
 line(108,545,612,545,sub,3,[6,6])
 for(let k=-4;k<=4;k++){
   let y=k/4,col=y>0?d:b
   if(y!==0)arrow(360,P(y)[1],...P(y),col,4,13)
 }
 plot(s=>P(s),-1,1,60,white,3)
 text('Druck',190,320,29,d);text('Zug',527,783,29,b)
 math('y = 0',542,517,28,white)
 let m=i===3?lerp(-1,1,h):i===4?lerp(-.5,-1,h):1
 mark(...P(m),m>0?d:b,10)
 if(i===5)mark(...P(-1),b,10)
 if(i===4)math(num(-m*100,0)+' %',170,771,32,b)
}
function torsion({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine,at}){
 grid()
 const f=ramp(u,.03,.59),X=360,Y=539,R=181
 const radius=i===2?f:i===3?1-f:i===5?1-f*.5:1
 let theta=i===0?-.69*f:0
 dot(X,Y,R,a+'15')
 arc(X,Y,R,0,tau,a,5)
 for(let j=0;j<12;j++){
   let phi=j*tau/12+theta,dx=Math.cos(phi),dy=Math.sin(phi)
   line(X,Y,X+R*dx,Y+R*dy,sub+'47',1.8)
   if(i===4||i===0){
     let x=X+R*dx,y=Y+R*dy
     arrow(x,y,x+dy*73,y-dx*73,d,4,13,f)
   }
 }
 arc(X,Y,R/2,0,tau,b+'9b',2,false,[6,6])
 dot(X,Y,7,white)
 if(i>0&&i!==4){
   let x=X+R*radius
   line(X,Y,x,Y,b,5)
   mark(x,Y,b,7)
   if(i>=2)arrow(x,Y,x,Y-124*radius,d,7,18)
   if(i===1)math('R',445,575,35,b)
   if(i===5||i===2)math('r = '+num(radius*10,1)+' mm',360,293,33,b)
 }
 if(i===0)text('Torsion',360,302,35,white)
 if(i===3)math('r = '+num(radius*10,1)+' mm',360,293,33,b)
 if(i===4)text('Tangential am Rand',360,294,31,d)
 if(i<3)text(['Drehung um die Achse','Durchmesser 20 mm','Größerer Radius, längerer Pfeil'][i],360,796,29,white)
 else math('τ = '+num(12*radius,1)+' MPa',360,791,36,d)
}
function spaltfeder({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 const f=ramp(u,.01,.62)
 if(i===5){
   const G=(x,y)=>[118+x*95,734-y*12.7],g=x=>3*x+5*Math.max(0,x-2),x=4+f
   arrow(86,734,644,734,sub,2,12);arrow(118,748,118,307,sub,2,12)
   math('F / N',124,283,28,white);math('x / mm',618,789,26,white)
   for(let j=0;j<=5;j++)math(j,G(j,0)[0],771,24,sub)
   for(let j of [6,22,30]){line(...G(0,j),...G(5,j),sub+'88',2,[5,6]);math(j,83,G(0,j)[1],25,sub)}
   for(let j of [2,4,5])line(...G(j,0),...G(j,g(j)),sub+'83',2,[6,7])
   line(...G(0,0),...G(2,6),a,6);line(...G(2,6),...G(5,30),b,6)
   mark(...G(2,6),d,7);mark(...G(4,22),white,7);mark(...G(x,g(x)),b,10)
   math('F = '+num(g(x),1)+' N',380,332,36,b)
   return
 }
 const x=i===0?0:i===1?1.5*f:i===2?lerp(1.5,2,f):i===3?2+1.2*f:3.2+.8*f
 const top=367+43*x,Y=715
 box(86,Y,548,30,4,sub+'33',sub,2)
 for(let j=0;j<2;j++){
   const X=j?489:235,delta=j?Math.max(0,x-2):x,F=(j?5:3)*delta,col=j?b:a,upper=j?Math.max(453,top):top
   const pts=[[X,upper],[X,upper+15]]
   for(let m=0;m<14;m++)pts.push([X+41*(m%2?1:-1),upper+15+(Y-upper-30)*(m+.5)/14])
   pts.push([X,Y-15],[X,Y])
   pathLine(pts,col,6)
   if(i===0)math(j?'5 N/mm':'3 N/mm',X,787,31,col)
   else math(num(F,1)+' N',X,787,33,col)
   if(F>0)arrow(X,top-34,X,top-34-F*8,col,6,14)
 }
 box(88,top-29,543,29,4,ink,white,3)
 if(x<2){
   line(579,top,579,453,d,4)
   for(let v of [top,453])line(562,v,599,v,d,3)
   if(!i)math('2 mm',493,413,31,d)
 }
 if(i===2)layer(f,()=>arc(489,top,26,0,tau,d,3))
 math('x = '+num(x,2)+' mm',360,294,36,white)
}
module.exports={profil,steiner,biegung,torsion,spaltfeder}
