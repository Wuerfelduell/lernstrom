const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
function hebelregel(p){
 const {a,b,d,white,sub,ink,c,grid,line,mark,arrow,arc,box,math,text,layer,pathLine,i,u,t}=p
 const X=x=>113+5*x,Y=486,z=ramp(u,.02,.78),mid=i===0?50:i===1?50-15*z:35
 grid()
 const x=X(mid),l=X(20),r=X(80)
 const label=['Zwei Phasen','Anteil der Probe','Gesamte Strecke','Rechter Abschnitt','Linke Phase','Rechte Phase','Massenbilanz'][i]
 text(label,360,315,30,white)
 line(86,Y,640,Y,sub,2);line(l,Y,r,Y,sub,5)
 if(i>=2)line(l,Y,r,Y,i===2?white:sub,6)
 if(i>=3)line(x,Y,i===3?lerp(x,r,z):r,Y,a,8)
 if(i>=5)line(l,Y,x,Y,b,8)
 for(let [m,s,col] of [[20,'α',a],[80,'β',b]]){
  mark(X(m),Y,col)
  math(s,X(m),407,44,col)
  math(m+' %',X(m),547,29,col)
 }
 if(i>0){
  pathLine([[x-12,Y+11],[x+12,Y+11],[x,Y-10]],white,2,[],true,white)
  arrow(x,391,x,464,d,4,13)
  math(num(mid,0)+' %',x,363,29,d,92)
 }
 if(i===2){
  line(l,642,lerp(l,r,z),642,white,3)
  for(const X of [l,r])line(X,629,X,655,white,3)
  math('80 − 20 = 60',360,735,41,white)
 }
 if(i>=3){
  math('15',(l+x)/2,454,25,b);math('45',(x+r)/2,454,28,a)
  const amount=i===3?0:i===4?.75*z:.75
  if(i>=4){
   box(106,644,506,64,14,'#1c223b')
   box(106,644,506*amount,64,14,a)
   layer(i===4?z:1,()=>math('α   75 %',282,675,33,ink))
   if(i>=5)layer(i===5?z:1,()=>{
    box(486,644,126,64,14,b)
    math('β  25 %',549,675,29,ink)
   })
  }
  math(i===3?'Rechts messen, links ablesen':i===4?'45 / 60 = 3/4':i===5?'15 / 60 = 1/4':'75 % + 25 % = 100 %',360,789,36,white)
 }
 if(i<2)math(i===0?'20 %     bis     80 %':'20 < 35 < 80',360,711,44,white)
}
function dehnung(p){
 const {a,b,d,white,sub,ink,grid,line,mark,arrow,math,box,layer,text,pathLine,i,u,t}=p
 const z=ramp(u,.04,.79)
 grid()
 function sample(j,y,len,col){
  const origin=122,end=origin+len*4.38
  const on=i===0||i===5||j===0&&i!==4||j===1&&i===4
  const f=i===0?z:i===1&&!j?z:i===4&&j?z:1,far=end+f*2*4.38
  layer(on?1:.34,()=>{
   const X=far
   const vertices=[[origin-33,y-34],[origin+19,y-34],[origin+34,y-15],[X-34,y-15],[X-19,y-34],[X+33,y-34],[X+33,y+34],[X-19,y+34],[X-34,y+15],[origin+34,y+15],[origin+19,y+34],[origin-33,y+34]]
   pathLine(vertices,col,3,[],true,col+'45')
   line(origin,y-79,origin,y+71,sub,2)
   line(end,y-79,end,y+71,sub,2,[7,6])
   line(far,y-60,far,y+61,d,4)
   arrow(far+34,y,far+75,y,d,4,14)
   math(len+' mm',(origin+end)/2,y-69,34,white)
   math(num(len+2*f,1)+' mm',(origin+end)/2,y+71,34,col)
   if(!j&&i>=2)math('ε₁ = 4 %',520,y,39,col)
  })
 }
 sample(0,426,50,a);sample(1,667,100,b)
 math(i===0?'ΔL = 2 mm':i<4?'2 / 50 = 0,04':'ε₂ = 2 %',360,815,32,white)
}
function elastisch(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,text,box,layer,i,u,t}=p
 const z=ramp(u,.02,.78),P=(e,v)=>[137+171*e,690-v*2.56]
 grid()
 for(let n=0;n<4;n++)line(...P(n,0),...P(n,135),'#ffffff1d',1)
 for(let n=0;n<=125;n+=25)line(...P(0,n),...P(2.85,n),'#ffffff1d',1)
 arrow(...P(0,0),...P(2.95,0),sub,2,14);arrow(...P(0,0),...P(0,145),sub,2,14)
 math('σ  [MPa]',155,304,29,sub)
 math('ε',645,721,29,sub)
 for(let [k,col] of [[1,a],[2,b]]){
  const y=i===0?136*z:136
  line(...P(0,0),...P(y*k/100,y),col,6)
  math('E'+(k===1?'₁':'₂'),P(k*1.36,136)[0]+28,332,34,col)
  if(i>0){
   const f=i===1?z:1
   line(...P(k,100),...P(k,(1-f)*100),col,3,[7,6])
   layer(f,()=>math(k===1?'0,001':'0,002',P(k,0)[0],731,29,col))
   mark(...P(k,100),col)
  }
 }
 if(i){
  line(...P(0,100),...P(2.6*(i===1?z:1),100),d,3,[6,7])
  math('100',92,P(0,100)[1],28,d)
 }
 if(i===3||i===4){
  line(...P(0,0),...P(1,0),white,3)
  arrow(...P(1,0),...P(1,100),white,3,11,z)
 }
 math(['Spannung über Dehnung','Gleiche Spannung','ε₂ = 2 ε₁','Steigung = Δσ / Δε','E₁ = 100 GPa','100 GPa   >   50 GPa'][i],358,807,35,white)
}
function massstab(p){
 const {a,b,d,white,sub,ink,grid,line,math,mark,arrow,text,box,pathLine,arc,layer,i,u,t}=p
 const z=ramp(u,.03,.87)
 grid(70,305,650,818,25)
 const ratio=i<=3?.5:i===4?.5+1.5*z:2
 function part(y,units,col){
  const U=units*4.15,left=360-U/2,right=left+U,h=.15*U
  box(left,y-h/2,U,h,h*.18,col+'45',col,3)
  for(const pt of [left+.11*U,right-.11*U]){
   arc(pt,y,h*.26,0,tau,col,2)
   line(pt-h*.39,y,pt+h*.39,y,col,1)
  }
  return [left,right,h]
 }
 const [l,r,h]=part(497,60*ratio,a)
 if(i>=2)layer(i===2?z:1,()=>part(711,60,b))
 for(let x of [l,r])line(x,355,x,497-h/2-9,sub,2)
 arrow(360,378,l,378,white,2,12);arrow(360,378,r,378,white,2,12)
 math(i>=3?'60':'?',360,336,37,d)
 if(i===1||i===2)text('Zeichnung',360,430,23,a)
 math(num(ratio*60,1)+' mm',360,584,37,a)
 if(i>=2)math('60 mm',360,776,36,b)
 else text('Gemessen auf Papier',360,716,29,sub)
}
function welle(p){
 const {a,b,d,sub,white,ink,c,grid,math,line,arc,arrow,mark,dot,box,plot,layer,text,pathLine,i,u,t}=p
 grid()
 const x=268,y=517,r=142,s=.65,z=ramp(u,.03,.82)
 const angle=-t*2.16-(i===5?u*u*5:0)
 const P=(u,r,cx=x)=>[cx+r*s*Math.cos(u),y+r*Math.sin(u)]
 function end(cx,size,fill){
  c.save();c.beginPath();c.ellipse(cx,y,size*s,size,0,0,tau);c.fillStyle=fill;c.fill()
  c.strokeStyle=a;c.lineWidth=3;c.stroke();c.restore()
 }
 const g=c.createLinearGradient(0,y-r,0,y+r)
 g.addColorStop(0,'#2b4157');g.addColorStop(.28,'#82c2d7');g.addColorStop(.58,'#325c84');g.addColorStop(1,'#172a43')
 end(477,r,'#233c55')
 box(x,y-r,209,2*r,0,g)
 line(x,y-r,477,y-r,a,3);line(x,y+r,477,y+r,a,3)
 end(x,r,'#1e2c47')
 for(let j=0;j<6;j++){
  const theta=angle+j*pi/3
  const pt=P(theta,100)
  dot(...pt,12,j===0?d:b,j===0)
  if(!j)arrow(x,y,...pt,d,5,14)
 }
 end(x,47,'#3e5b7a');mark(x,y,white,6)
 const from=angle-.2,to=from-1.42*pi
 plot(v=>P(v,174),from,to,100,d,5)
 arrow(...P(to+.24,174),...P(to,174),d,5,17)
 text('schematisch',469,316,23,sub)
 const tags=['300 U/min','5 U/s','2π je Umdrehung','12 Nm · 10π rad/s','P ≈ 377 W','600 U/min   →   ca. 754 W']
 math(tags[i],360,765,39,white)
}
module.exports={hebelregel,dehnung,elastisch,massstab,welle}
