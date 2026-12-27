const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
function balkenopt(p){
 const {a,b,d,white,sub,ink,text,line,math,box,dot,mark,arc,layer,arrow,grid,i,u,t}=p
 const x=352,y=514,r=187,k=Math.sqrt(12),z=ramp(u,.04,.84)
 const widths=[lerp(2.1,4.54,z),4.54,lerp(4.54,3.8,z),lerp(3.8,5.3,z),lerp(5.3,k,z),lerp(3*Math.SQRT2,k,z),k]
 const w=widths[i],h=Math.sqrt(36-w*w),X=w*r/6,Y=h*r/6,score=w*h*h
 grid()
 for(let j=1;j<=6;j++)arc(x,y,r*(j/7),0,tau,'#dd9b7741',1.8)
 arc(x,y,r,0,tau,'#ba8761',8);arc(x,y,r-7,0,tau,'#e3b585',3)
 box(x-X,y-Y,2*X,2*Y,0,a+'3d',a,4)
 if(i===5){
  const m=r/Math.SQRT2
  p.pathLine([[x-m,y-m],[x+m,y-m],[x+m,y+m],[x-m,y+m]],sub,2,[7,6],true)
 }
 if(i===1||i===2){
  line(x-X,y+Y,x+X,y-Y,white,4)
  p.pathLine([[x+X-21,y+Y],[x+X-21,y+Y-21],[x+X,y+Y-21]],d,4)
  p.at(x,y,()=>{box(-43,-26,86,52,15,ink);math('6',0,1,39,white)},-Math.atan2(Y,X))
 }else{
  math('T',x,y-28,28,white)
  math(num(score,1),x,y+20,42,a)
 }
 for(const sx of [-1,1])for(const sy of [-1,1])mark(x+sx*X,y+sy*Y,a,5)
 line(x-X,731,x+X,731,b,3)
 for(let s of [-1,1])line(x+s*X,721,x+s*X,740,b,3)
 line(591,y-Y,591,y+Y,d,3)
 for(let s of [-1,1])line(580,y+s*Y,603,y+s*Y,d,3)
 math('b = '+num(w,2),x,782,35,b)
 math('h',623,y,39,d)
 math(num(h,2),624,y+45,28,d,85)
}
function silo(p){
 const {a,b,d,white,sub,ink,c,grid,line,layer,mark,text,math,arrow,plot,box,i,u,t}=p
 const z=ramp(u,.065,.88)
 const radius=[lerp(5.1,7.3,z),lerp(7.3,5.8,z),lerp(5.8,6.1,z),6.1,lerp(6.1,7.7,z),lerp(7.7,5.3,z),lerp(5.3,6,z),6][i]
 const h=360/(radius*radius)-2*radius/3
 const x=337,y=705,R=radius*25,H=h*25,Y=y-H,fl=R*.19
 grid()
 const skin=(tone)=>{const g=c.createLinearGradient(x-R,0,x+R,0);g.addColorStop(0,'#2f3445');g.addColorStop(.32,tone);g.addColorStop(1,'#213453');return g}
 function oval(oy,col,fill=false,sw=3){
  c.save();c.beginPath();c.ellipse(x,oy,R,fl,0,0,tau)
  if(fill){c.fillStyle=fill;c.fill()}
  c.strokeStyle=col;c.lineWidth=sw;c.stroke();c.restore()
 }
 oval(y,a,skin(a+'ad'))
 box(x-R,Y,2*R,H,0,skin(a+'aa'))
 line(x-R,Y,x-R,y,a,3);line(x+R,Y,x+R,y,a,3)
 c.beginPath();c.arc(x,Y,R,pi,tau);c.closePath();c.fillStyle=skin(b+'b9');c.fill();c.strokeStyle=b;c.lineWidth=3;c.stroke()
 for(let j=1;j<5;j++){
  const theta=(j/5)*pi/2
  c.beginPath();c.ellipse(x,Y-Math.sin(theta)*R,R*Math.cos(theta),fl*Math.cos(theta),0,0,pi)
  c.strokeStyle=b+'ae';c.lineWidth=1.6;c.stroke()
 }
 for(let k=-2;k<=2;k++)plot(v=>[x+R*Math.cos(v)*k*.34,Y-R*Math.sin(v)+fl*Math.cos(v)*Math.sqrt(1-(k*.34)**2)],0,pi/2,43,b+'7e',1.4)
 oval(Y,b,'#16233172')
 if(i===3){
  layer(z,()=>oval(y,d,d+'69',4))
  text('Boden',x,759,25,d)
 }
 arrow(x,Y,x+R,Y,d,4,14);mark(x,Y,d,5)
 math('r',x+R*.53,Y-32,32,white)
 const right=x+R+32
 line(right,Y,right,y,white,2)
 line(right-9,Y,right+9,Y,white,2);line(right-9,y,right+9,y,white,2)
 math('h',right+27,(Y+y)/2,34,white)
 if(i===7){
  line(111,Y-R,111,y,b,3)
  for(const yy of [Y-R,y])line(100,yy,122,yy,b,3)
  math('H',77,(Y-R+y)/2,31,b)
 }
 const note=i===3?'Mantel  +  Kreis  +  Kuppel':'r = '+num(radius,2)+'     h = '+num(h,2)
 math(note,360,807,35,white)
}
function kruemmung(p){
 const {a,b,d,sub,white,grid,math,line,mark,arrow,arc,plot,layer,text,i,u,t}=p
 grid()
 const x=356,y=700,s=94,P=(a,b)=>[x+a*s,y-b*s]
 arrow(55,y,657,y,sub,2,12);arrow(x,y+47,x,287,sub,2,12)
 const z=ramp(u,.05,.87)
 const radius=i===0?1.05+1.09*z:i===1?1.77:i===2?1.77:i===3?1.77+.23*z:2
 if(i===0)for(let k of [1.05,1.58,2])arc(x,y-k*s,k*s,0,tau,b+'50',2,false,[6,7])
 if(i===1||i===5){
   line(82,y,631,y,d,5);arrow(x,y,x,y-2.9*s,b,5,14,z)
 }
 arc(x,y-radius*s,radius*s,0,tau,b,5)
 plot(v=>P(v,v*v/4),-3.1,3.1,156,a,7)
 if(i>=2){
   const f=i===2?z:1
   arrow(x,y,x,y-radius*s,b,5,15,f)
   math('R',x+32,y-radius*s/2,34,b)
 }
 mark(x,y,white);mark(x,y-radius*s,b)
 if(i>=4)math('M',x-39,y-radius*s,38,b)
 if(i===6){
   const v=1.88*z,circleY=2-Math.sqrt(4-v*v)
   line(...P(v,v*v/4),...P(v,circleY),white,3)
   mark(...P(v,v*v/4),a,6);mark(...P(v,circleY),b,6)
 }
 math(['Gleiche Tangente','Normale im Ursprung','Nach oben geöffnet','f′(0) = 0','R = 2','M = (0, 2)','Parabel und Kreis'][i],360,796,34,white)
}
function beschleunigung(p){
 const {a,b,d,sub,white,grid,math,line,mark,arrow,arc,plot,layer,text,i,u,t}=p
 grid()
 const P=t=>[105+213*t,698-142*t*t]
 const z=ramp(u,.035,.87),s=i<2?z:1
 const [x,y]=P(s)
 const size=48
 arrow(85,698,637,698,sub,2,12);arrow(105,744,105,322,sub,2,12)
 math('x',616,729,27,sub);math('y',84,325,27,sub)
 plot(P,0,1.62,136,'#a8b7d5',4)
 plot(P,0,s,100,a,7)
 if(i>0){
  if(i===2){
   line(x,y,x+size*3,y,a,3,[6,5]);line(x+size*3,y,x+size*3,y-size*4,a,3,[6,5])
   math('3',x+size*1.5,y+29,31,a);math('4',x+size*3+29,y-size*2,31,a)
  }
  arrow(x,y,x+3*size,y-4*s*size,a,6,16)
  math('v',x+3*size+28,y-4*s*size,36,a)
 }
 if(i>=3){
  arrow(x,y,x,y-4*size,d,6,17,i===3?z:1)
  math('a',x-29,y-4*size,36,d)
 }
 if(i>=4){
   const U=x+1.92*size,V=y-2.56*size
   line(U,V,x,y-4*size,sub,2,[6,5])
   arrow(x,y,U,V,white,5,14,i===4?z:1)
   if(i===6){
    arrow(U,V,x,y-4*size,b,5,14,z)
    p.pathLine([[U-10,V+13.33],[U-23.33,V+3.33],[U-13.33,V-10]],white,2)
   }
 }
 mark(x,y,a)
 const note=['r(t)','Tangente','3² + 4² = 5²','a = v′','Anteil auf der Tangente','16 / 5 = 3,2','3,2² + 2,4² = 4²']
 math(note[i],360,798,37,i===6?b:white)
}
function zeitpunkt(p){
 const {a,b,d,sub,white,grid,line,arrow,mark,plot,text,layer,math,i,u,t}=p
 const P=(m,v)=>[127+m*170,687-v*42]
 const f=m=>P(m,8*Math.tanh(m)),z=ramp(u,.02,.83),at=Math.atanh(.5)
 grid()
 arrow(107,687,642,687,sub,2,14);arrow(127,711,127,310,sub,2,14)
 math('t',637,718,30,sub);math('v',100,312,30,sub)
 for(let v of [4,8]){
  line(...P(0,v),...P(2.84,v),v===8?sub:d,2,[8,7])
  math(String(v),94,P(0,v)[1],33,v===8?sub:d)
 }
 plot(f,0,2.91,135,b,7)
 if(i<=1){
  const x=i===0?z*2.7:2.7-z*(2.7-at)
  mark(...f(x),a)
 }else{
  const [x,y]=f(at)
  arrow(x,y,x,687,d,4,14,i===2?z:1)
  mark(x,y,d)
  layer(i===2?z:1,()=>math(i<5?'?':'0,54931',x,725,29,d))
 }
 const note=['Grenze 8','Ziel 4','Zeit gesucht','t = artanh(1/2)','2t = ln(3)','t ≈ 0,54931','Probe bestanden']
 math(note[i],360,794,38,white)
}
module.exports={balkenopt,silo,kruemmung,beschleunigung,zeitpunkt}
