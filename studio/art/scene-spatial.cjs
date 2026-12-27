const {tau,pi,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function betrag({a,b,d,t,i,u,line,arrow,grid,math,text,box,arc,dot,mark,layer,badge,ink,sub}){
  grid()
  const X=x=>360+59*(x-2),Y=560
  let L=i===2?ramp(u,.04,.86):i>2?1:0, R=i===3?ramp(u,.03,.87):i>3?1:0
  arrow(63,Y,666,Y,sub,3,14)
  for(let n=-2;n<=6;n++){
    const x=X(n),color=n===2?a:(n===-1&&L||n===5&&R)?b:sub
    line(x,Y-11,x,Y+11,color,3)
    math(num(n),x,Y+50,30,color)
  }
  const moving=2+2.55*Math.cos(t*1.52)
  if(i<2||i===5){
    const v=i===5?0:moving
    line(X(2),Y-89,X(v),Y-89,a,4)
    for(const x of [2,v])line(X(x),Y-89,X(x),Y-20,a+'ae',2,[5,6])
    badge(i===5?'d = 2':'d = '+num(Math.abs(v-2)),(X(v)+X(2))/2,Y-142,a)
    mark(X(v),Y,b,9)
  }
  if(i===2||i===3){
    const f=i===2?L:R,s=i===2?-1:1
    for(let n=0;n<3;n++)arc(X(2+s*(n+.5)),Y-27,29.5,s===1?pi:0,(s===1?pi:0)+s*pi*sat(f*3-n),d,4,s===-1)
    badge(i===2?'−3':'+3',X(2+1.5*s),Y-118,d)
  }
  if(i>=2){
    line(X(2-3*L),Y,X(2+3*R),Y,a,8)
    for(const val of [2-3*L,2+3*R])if(val!==2){dot(X(val),Y,12,ink);arc(X(val),Y,12,0,tau,b,5)}
    if(i===4){
      for(const x of [-1,5])arc(X(x),Y,16+6*Math.sin(pi*u),0,tau,b+'88',3)
    }
    if(i===5)mark(X(0),Y,b)
  }
  mark(360,Y,a,8)
  badge(i<=1?'Mitte  2':i===2?'linke Grenze':i===3?'rechte Grenze':i===4?'offene Grenzen':'0 liegt darin',360,726,b)
}
function projektion({a,b,d,t,i,u,line,arrow,grid,math,text,box,arc,dot,mark,layer,badge,ink,sub,at,pathLine}){
  grid()
  const x=202,y=622
  line(65,779,654,779,sub,3)
  // Two wheels, with the force acting on the coupling.
  box(112,653,242,80,20,'#25374b','#7b8fa9',3)
  for(const wx of [159,307]){
    dot(wx,751,29,ink);arc(wx,751,27,0,tau,sub,4)
    at(wx,751,()=>{line(-19,0,19,0,sub,2);line(0,-19,0,19,sub,2)},0)
    dot(wx,751,6,b)
  }
  line(202,653,x,y,sub,7)
  const angle=i===0?-.3*(1-ramp(u,.02,.75)):0
  let X=x+400*Math.cos(-Math.atan(.75)+angle),Y=y+400*Math.sin(-Math.atan(.75)+angle)
  if(i>0){
    pathLine([[x,y],[X,y],[X,Y]],a+'b0',3,[8,7],true,a+'0c')
    pathLine([[X-23,y],[X-23,y-23],[X,y-23]],sub,3)
    math('3 N',579,507,34,b)
    math('4 N',416,y+41,35,d)
  }
  arrow(x,y,X,Y,a,8,22)
  badge('5 N',X-53,Y-39,a)
  if(i>=2){
    const sign=i===5?1-2*ramp(u,0,.49):1
    arrow(x,y+3,x+sign*80,y+3,b,7,16)
    math('e',x+sign*64,y-36,31,b)
  }
  if(i===4||i===5){
    layer(.75,()=>arrow(x,y,X,y,d,8,24,i===4?ramp(u,0,.62):1))
    badge(i===5?'−4 N':'+4 N',169,358,d)
  }
  mark(x,y,a)
}
function ebene({a,b,d,t,i,u,line,arrow,grid,math,text,box,arc,dot,mark,layer,badge,ink,sub,pathLine,at}){
  grid()
  // Section z = 1. Slope −3/4, normal (3,4), scaled consistently at 69 px per unit.
  const H=[290,664],P=[455.6,443.2]
  const pt=(s,v=0)=>[H[0]+.8*s+.6*v,H[1]+.6*s-.8*v]
  pathLine([pt(-250),pt(225),pt(225,-40),pt(-250,-40)],a+'30',1,[],true,a+'18')
  line(...pt(-250),...pt(225),a,6)
  math('E',116,574,42,a)
  pathLine([pt(0,27),pt(27,27),pt(27,0)],d,3)
  line(...H,...P,sub,3,[9,8])
  if(i===1||i===4){
    arrow(...H,...pt(0,345),b,7,20,ramp(u,.01,.56));math('n',486,337,39,b)
  }
  let f=i===0?.37*ramp(u,.22,.93):i===6?ramp(u,.05,.69):0
  if(i>=5)arrow(...P,...H,d,6,16,i===5?ramp(u,.05,.58):1)
  mark(...H,a,7);math('H',238,696,34,a)
  mark(...P,b,9);math('P',506,435,36,b)
  if(f>0)mark(...pt(0,276*(1-f)),d,8)
  const msg=['z = 1','n = (3, 4, 0)','6 + 24','30 − 10','∥n∥ = 5','d = 4','−1,2 + 11,2 = 10'][i]
  badge(msg,i===6?280:216,348,i>=5?d:a)
}
function zaun({a,b,d,t,i,u,line,arrow,grid,math,text,box,arc,dot,mark,layer,badge,ink,sub,pathLine,at,plot,white}){
  grid()
  let x=i===0?2.45+1.55*Math.sin(t*1.35):i===1?3.5-1.5*ramp(u,.1,.76):i===2?2+1.4*ramp(u,.48,.95):i===3?3.4+1*ramp(u,0,.9):i===4?4.4:i===5?4.4+.6*ramp(u,0,.63):5
  const w=(10-x)*53,h=x*53,X=360-w/2,Y=497-h/2
  box(X,Y,w,h,4,'#18413e',a,4)
  for(let k=0;k<=8;k++)for(let v of [0,1])dot(X+w*k/8,Y+h*v,4,d)
  for(let k=1;k<=4;k++)for(let v of [0,1])dot(X+w*v,Y+h*k/5,4,d)
  math(num(10-x)+' m',360,Y-37,33,a)
  math(num(x)+' m',X+w+54,497,32,a)
  text(num(x*(10-x),1)+' m²',360,497,39,white,'center','display',700,w-10)
  const p=z=>[123+47*z,812-5.8*z*(10-z)]
  line(116,812,607,812,sub,2)
  plot(p,0,10,140,b,5,1,true)
  mark(...p(x),d,8)
  if(i>=4){
    const [x0,y0]=p(x),m=5.8*(10-2*x)
    line(x0-94,y0+2*m,x0+94,y0-2*m,d,3)
  }
  if(i===6){
    for(let v of [0,10])arc(...p(v),9+4*Math.sin(6*u),0,tau,a,3)
  }
}
module.exports={betrag,projektion,ebene,zaun}
