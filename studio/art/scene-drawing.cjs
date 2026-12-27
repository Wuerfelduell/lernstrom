const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function defekt({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc,dot,radial}){
 const P=(x,y)=>[118+96*x,361+y*91]
 function atom(X,Y,r,C){
   dot(X,Y,r,'#17243a')
   radial(X-r*.31,Y-r*.34,r*1.17,C,C+'23')
   arc(X,Y,r,0,tau,C,2)
   dot(X-r*.27,Y-r*.29,4,white)
 }
 for(let x=0;x<6;x++)line(...P(x,0),...P(x,4),sub+'46',2)
 for(let y=0;y<5;y++)line(...P(0,y),...P(5,y),sub+'46',2)
 const f=i===5?ramp(u,.18,.7):0
 for(let x=0;x<6;x++)for(let y=0;y<5;y++){
   const [X,Y]=P(x,y)
   if(i===5&&x===3&&y===2)continue
   if(x===2&&y===2&&(i===1||i===4||i===5||i===0&&u>.65)){
     layer(i===0?ramp(u,.65,.95):i===5?1-f:1,()=>arc(X,Y,27,0,tau,d,4,false,[6,9]))
     if(i===0)layer(1-ramp(u,.65,.95),()=>atom(X,Y,26,a))
     continue
   }
   const subAtom=(i===3||i===4)&&x===4&&y===1
   atom(X,Y,subAtom?31:26,subAtom?b:a)
 }
 if(i===2||i===4){
   const [X,Y]=P(1.5,2.5)
   layer(i===2?ramp(u,.03,.69):1,()=>{atom(X,Y,18,d);arc(X,Y,29,0,tau,d,3)})
 }
 if(i===5){
   atom(...P(3-f,2),26,a)
   layer(f,()=>arc(...P(3,2),27,0,tau,d,4,false,[6,9]))
   arrow(...P(2.94,1.52),...P(2.06,1.52),a,4,13)
   arrow(...P(2.06,2.48),...P(2.94,2.48),d,4,13)
 }
 badge(['MODELL IN 2D','PLATZ FREI','DAZWISCHEN','ERSETZT','DREI PUNKTFEHLER','ATOM ←    → LÜCKE'][i],358,806,i===3?b:d)
}
function toleranz({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc,dot,at}){
 grid()
 const X=n=>304+57*n
 box(147,339,428,95,2,'#192f45',sub,2)
 line(111,387,611,387,sub,1.8,[23,6,4,6])
 for(const x of [147,575])line(x,437,x,540,white,2)
 arrow(292,506,147,506,white,2,12);arrow(449,506,575,506,white,2,12)
 text('20',i?316:361,502,45,white,'center','mono')
 if(i>=1){
   text('+0,04',407,479,23,a,'center','mono')
   text('−0,02',407,520,23,b,'center','mono')
 }
 const f=ramp(t,11.8,15.2),g=ramp(t,17.2,21.3)
 if(i>1){
   box(X(-2*g),647,(4*f+2*g)*57,41,3,a+'38')
   for(const [j,color,alpha] of [[4,a,f],[-2,b,g]])layer(alpha,()=>line(X(j),602,X(j),699,color,5))
 }
 line(79,684,647,684,sub,2)
 for(let j=-3;j<=5;j++){
   const color=j===0?white:j===-2&&i>2?b:j===4&&i>1?a:sub
   line(X(j),653,X(j),698,color,3)
   if(j===0||j===-2&&i>2||j===4&&i>1)text(j===0?'20,00':j===-2?'19,98':'20,04',X(j),730,26,color,'center','mono')
 }
 if(i===4){
  line(X(-2),600,X(4),600,d,4)
  badge('0,06 mm',X(1),600,d,23)
 }else if(i===0||i===5){
  const pos=i===5?3:3*ramp(u,.07,.83)
  arrow(X(pos),577,X(pos),648,d,6,17);mark(X(pos),658,d,7)
  if(i===5)badge('20,03 mm',X(pos),573,d,23)
 }
 badge('Teilung 0,01 mm',360,809,sub,22)
}
module.exports={defekt,toleranz}
