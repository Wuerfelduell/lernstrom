const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function rolle({i,u,t,age,at,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d,pathLine}){
  grid()
  // A fixed return pulley directs the free end downwards. Inextensible
  // rope: shortening two supporting lengths by h pays out 2h at the end.
  const R=52,y0=386,X=253,mobile=i>=2
  const p=mobile?i<4?0:i===4?ramp(u,.05,.92):1:i===0?0:ramp(u,.12,.87)
  const Y=620-p*116,xp=X+R*2,yp=426+(mobile?2:1)*p*116
  box(134,294,341,23,5,'#677991',sub,2)
  function wheel(x,y,theta,col){
    dot(x,y,R,ink)
    arc(x,y,R-6,0,tau,col,6)
    for(let n=0;n<6;n++){
      const theta2=n*pi/3+theta
      line(x,y,x+(R-9)*Math.cos(theta2),y+(R-9)*Math.sin(theta2),col+'bd',5)
    }
    mark(x,y,col,7)
  }
  line(xp,316,xp,y0,sub,8)
  wheel(xp,y0,(yp-426)/R,sub)
  arc(xp,y0,R,pi,tau,b,5)
  line(xp+R,y0,xp+R,yp,b,5)
  const x=mobile?X:X+R
  line(X+R,y0,X+R,Y,b,5)
  if(mobile){
    wheel(x,Y,-p*116/R,a)
    line(x-R,316,x-R,Y,b,5);mark(x-R,316,a,7)
    arc(x,Y,R,0,pi,b,5)
    for(let sx of [x-R,x+R]){
      arrow(sx,Y-10,sx,Y-104,a,6,16)
    }
  }
  const weightY=Y+72
  line(x,Y,x,weightY,white,6)
  box(x-74,weightY,148,70,15,a+'33',a,3)
  math('200 N',x,weightY+35,33,white)
  arrow(xp+R,yp,xp+R,yp+76,d,7,18)
  badge(mobile&&i>=3?'100 N':mobile||i===0?'F ?':'200 N',544,yp+29,d,26)
  if(i>=4){
    line(110,620,194,620,sub,2,[5,6])
    arrow(121,620,121,Y,a,4,13)
    badge('h',85,562,a)
    badge('2h',540,476,b)
    arrow(480,426,480,yp,b,3,14)
  }
  if(i===2)badge('2 × F',115,455,a)
}
function druck({i,u,t,age,at,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d,pathLine}){
  grid()
  const top=371,bottom=775,wall=340
  box(75,top,wall-75,bottom-top,0,b+'21')
  for(let k=0;k<8;k++){
    const x=109+64*(k%4)+3*Math.sin(t*.92+k),y=top+22+((k*121+9*Math.cos(t*.34+k)+348)%348)
    arc(x,y,4+k%3,0,tau,b+'65',2)
  }
  line(75,top,wall,top,b,6)
  pathLine([[75,309],[75,bottom],[wall,bottom],[wall,310]],white,7)
  badge('Oberfläche',203,316,b,23)
  const focus=i===0?ramp(u,.18,.91):i<=2?.36+.25*Math.sin(t*.74):i===3?.5:i===4?.5+.5*ramp(u,.06,.77):1
  const y=top+404*focus
  line(109,y,wall-2,y,b,3,[4,7])
  arrow(123,top,123,y,b,4,13)
  if(y>435)badge(i>=3?num(focus*2,2)+' m':'h',216,(y+top)/2,b,24)
  for(let n=1;n<=10;n++){
    let f=n/10
    const Y=top+f*404,lit=f<focus+.0001||i>=5
    arrow(wall+6,Y,wall+6+269*f,Y,lit?a:sub+'42',lit?5:3,lit?14:11)
  }
  if(i<5){
    arrow(wall+6,y,wall+6+269*focus,y,d,7,18)
    mark(wall,y,d,6)
    if(i===3||i===4)badge('≈ '+num(Math.round(focus*200)/10,1)+' kPa',541,355,d,26)
    else badge(i===0?'?':i===1?'ρ · g · h':'ρ · g ≈ 10⁴ N/m³',514,341,d,i===2?18:26)
  }else{
    const u1=ramp(u,.04,.62)
    line(wall+6,top,wall+6+269*u1,top+404*u1,d,5)
    badge('Druckprofil',522,342,d,23)
  }
  math('0',377,top,29,white)
}
module.exports={rolle,druck}
