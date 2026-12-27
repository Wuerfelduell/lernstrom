const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function mengen({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc,dot}){
 const X=k=>231+67*k
 for(let k=-2;k<=5;k++){
  line(X(k),363,X(k),737,sub+'38',1.8,[7,9])
  text(num(k),X(k),789,28,k===1||k===3?d:sub)
 }
 function ran(y,ll,lo,rr,ro,col,title,f){
   const left=X(ll),right=X(rr)
   text(title,353,y-48,27,col,'center','mono')
   line(71,y,619,y,sub+'99',2)
   for(let j=-2;j<=5;j++)line(X(j),y-6,X(j),y+6,sub,1.8)
   line(left,y,lerp(left,right,f),y,col,12)
   for(const [x,open] of [[left,lo],[right,ro]]){
     dot(x,y,13,open?ink:col)
     arc(x,y,12,0,tau,col,4)
   }
 }
 ran(407,-2,false,3,true,a,'A',i===0?ramp(u,.02,.57):1)
 ran(556,1,true,5,false,b,'B',i===0?ramp(u,.32,.94):1)
 if(i>=3)layer(ramp(t,17.1,18.3),()=>{
   box(X(1),338,X(3)-X(1),410,10,d+'10')
   ran(701,1,true,3,true,d,'A ∩ B',ramp(t,17.3,21.2))
 })
 if(i===1||i===2||i===4){
  const first=i===2?1:i===1?3:u<.5?1:3,Y=first===1?556:407
  arc(X(first),Y,25+4*Math.sin(t*5),0,tau,d,3)
 }
}
function dnf({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc,dot,radial}){
 grid()
 const active=i===0?Math.min(3,Math.floor(4*u)):i===1?u<.48?0:1:i===2?u<.48?2:3:i===3?1:i===4?2:u<.5?1:2
 const lit=active===1||active===2
 for(let j=0;j<2;j++){
   const X=171+j*145,on=j===0?active>=2:active%2===1,col=j===0?a:b
   box(X-49,338,98,57,30,on?col+'72':ink,sub,2)
   dot(X+(on?20:-20),366,21,on?col:sub)
   text(j?'B':'A',X,307,23,col)
 }
 if(lit)radial(548,365,104,d+'90')
 arc(548,359,38,0,tau,lit?d:sub,4)
 dot(548,359,30,lit?d:ink,lit)
 line(526,409,570,409,sub,5);line(533,422,563,422,sub,4)
 const coords=[177,314,546]
 for(const [j,l] of ['A','B','Licht'].entries())text(l,coords[j],475,26,j===0?a:j===1?b:d)
 for(let row=0;row<4;row++){
  const y=542+78*row,on=row===1||row===2
  box(101,y-33,518,65,13,row===active?d+'2c':on&&i>=3?d+'12':'#12213999',row===active?d:sub+'4b',2)
  for(const [j,v] of [Math.floor(row/2),row%2,Number(on)].entries())text(v,coords[j],y,34,j===2&&on?d:white,'center','mono',500)
  line(411,y-23,411,y+23,sub+'88',2)
 }
}
function umkehrung({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc,dot,axis}){
 grid()
 const P=(x,y)=>[255+66*x,724-66*y]
 for(let j=-2;j<=5;j++)line(...P(j,0),...P(j,5.75),sub+'30',1)
 for(let j=1;j<=5;j++)line(...P(-2.57,j),...P(5.43,j),sub+'30',1)
 arrow(...P(-2.7,0),...P(5.7,0),sub,2,12);arrow(...P(0,-.32),...P(0,6.1),sub,2,12)
 plot(x=>P(x,x*x+1),0,2.18,65,a,6,1,true)
 layer(1-ramp(t,11.4,15.2),()=>plot(x=>P(x,x*x+1),-2.18,0,65,a,6,1,true))
 for(const x of [-2,2]){
   if(x===-2&&i>=2)continue
   line(...P(x,0),...P(x,5),d,2,[7,8])
   math(num(x),P(x,0)[0],763,33,d)
   mark(...P(x,5),d)
 }
 line(...P(i<2?-2.4:0,5),...P(2,5),d,3,[4,6])
 badge('5',255,357,d)
 if(i>=3){
   line(...P(0,0),...P(5.5,5.5),sub,3,[7,7])
   const f=ramp(t,23.1,30.5)
   plot(x=>P(lerp(x,x*x+1,f),lerp(x*x+1,x,f)),0,2.18,80,b,6)
   mark(...P(2+3*f,5-3*f),b)
   if(i===5)badge('(5 ∣ 2)',563,651,b)
 }
 if(i===2)badge('x ≥ 0',508,739,a)
}
function verkettung({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc,dot}){
 grid()
 function machine(x,y,twice){
   const C=twice?a:b
   box(x-61,y-52,122,104,21,C+'26',C,3)
   line(x-39,y-69,x+39,y-69,C,4)
   math(twice?'× 2':'+ 3',x,y,46,C)
   text(twice?'f':'g',x,y-107,33,C)
 }
 function row(y,reverse,r){
   const nums=reverse?[4,8,11]:[4,7,14]
   arrow(86,y,648,y,sub,2,13)
   machine(213,y,reverse)
   machine(494,y,!reverse)
   for(let k=0;k<3;k++){
     const x=87+267*k
     layer(k?ramp(r,k-.7,k-.09):1,()=>{
       dot(x,y,38,ink);arc(x,y,37,0,tau,k===2?d:sub,3)
       math(nums[k],x,y,38,k===2?d:white)
     })
   }
   if(r>0&&r<2)dot(87+r*267,y+73,8,d,true)
 }
 row(448,false,ramp(t,5.7,10.5)+ramp(t,11.4,16.3))
 if(i>=3)row(717,true,ramp(t,17.2,22)+ramp(t,23,27.8))
 if(i<3)badge(i===0?'Welche zuerst?':'g vor f',357,691,b)
 if(i===5)badge('14 − 11 = 3',354,807,d)
}
function fallform({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc,dot}){
 const P=(x,y)=>[359+x*99,704-y*77]
 for(let j=-2;j<=2;j++)line(...P(j,-.3),...P(j,4.85),sub+'35',1.2)
 for(let j=0;j<=4;j++)line(...P(-2.8,j),...P(2.8,j),sub+'35',1.2)
 arrow(68,704,646,704,sub,2,13);arrow(359,749,359,307,sub,2,13)
 math('0',327,741,28,sub);math('2',327,548,28,b)
 if(i===0){badge('x < 0',197,435,a);badge('x ≥ 0',508,435,b)}
 if(i>=1){
   plot(x=>P(x,-x),-2.7,0,70,a,6,ramp(t,6,10),true)
   dot(...P(0,0),12,ink);arc(...P(0,0),12,0,tau,a,4)
 }
 if(i>=2){plot(x=>P(x,x+2),0,2.7,70,b,6,ramp(t,11.7,16),true);mark(...P(0,2),b)}
 if(i===4){
   const left=u<.55
   if(left)mark(...P(-1,1),d)
   badge(left?'(−1 ∣ 1)':'(0 ∣ 2)',187,352,left?a:b)
 }
 if(i===5){line(...P(0,.27),...P(0,1.7),d,4,[6,8]);badge('Sprung um 2',518,629,d)}
}
module.exports={mengen,dnf,umkehrung,verkettung,fallform}
