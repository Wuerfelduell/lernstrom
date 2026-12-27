const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function wurzeln({i,u,t,age,intro,grid,axis,dot,arc,arrow,mark,line,text,math,badge,layer,plot,pathLine,white,sub,ink,a,b,d}){
  const O=[360,559],r=185
  const xy=(ang,f=1)=>[O[0]+r*f*Math.cos(ang),O[1]-r*f*Math.sin(ang)]
  axis(...O,r,r,1.52,1.29,['Re',''])
  text('Im',298,336,23,sub,'right','mono')
  arc(...O,r,0,tau,a+'45',3,false,[7,9])
  const roots=['1','i','−1','−i']
  const col=k=>k%2?b:a
  function root(k,p){
    layer(p,()=>{
      mark(...xy(k*pi/2),col(k),10)
      const [x,y]=xy(k*pi/2,1.22)
      badge(roots[k],x,y,col(k),26)
    })
  }
  if(i===0){
    arrow(...O,...xy(0),a,6,16,ease(age))
    root(0,intro)
    const p=t*.48
    mark(...xy(p),d,8)
    math('?',...xy(p,1.17),39,d)
  }else if(i===1){
    root(0,1);root(2,ramp(u,.1,.38))
    for(let k of [1,3])layer(ramp(u,.49,.8),()=>math('?',...xy(k*pi/2),49,d))
  }else if(i===2){
    const ang=tau*ease(u)
    arc(...O,r,0,-ang,b,6,true)
    arrow(...O,...xy(ang),d,6);mark(...xy(ang),d)
    badge('1',...xy(ang,.6),d,23)
    root(0,1);root(2,1)
  }else if(i===3){
    const ang=pi/2*ramp(u,.02,.79)
    arc(...O,r*.92,0,-4*ang,d,5,true)
    arc(...O,r*.49,0,-ang,b,5,true)
    arrow(...O,...xy(ang),b,6)
    mark(...xy(4*ang,.92),d)
    badge('φ = '+Math.round(ang*180/pi)+'°',221,784,b,23)
    badge('4φ = '+Math.round(ang*720/pi)+'°',491,784,d,23)
    root(0,1)
  }else{
    const j=i===4?4*ramp(u,.08,.92):4*ramp(u,.05,.92)
    for(let k=0;k<4;k++){
      const lo=k*pi/2,step=sat(j-k)
      if(i===4){
        if(step>0)arc(...O,r, -lo,-lo-step*pi/2,col(k),6,true)
        line(...O,...xy(lo),col(k)+'95',3,[6,9])
        if(step>.83)math('90°',...xy(lo+pi/4,.63),31,col(k))
      }else{
        const A=xy(lo),B=xy(lo+pi/2)
        line(...A,lerp(A[0],B[0],step),lerp(A[1],B[1],step),col(k),7)
      }
      root(k,i===4?sat((j-k)*4):1)
    }
    if(i===4)arrow(...O,...xy(j*pi/2),d,4)
    else layer(ramp(u,.77,1),()=>pathLine([xy(0),xy(pi/2),xy(pi),xy(1.5*pi)],a,0,[],true,a+'1f'))
  }
  dot(...O,5,white)
}
function determinante({i,u,t,age,intro,grid,arrow,mark,dot,line,text,math,badge,box,pathLine,layer,white,sub,ink,a,b,d}){
  grid()
  let h=i===0?4-1.6*ramp(u,.2,.9):i===1?2.4+1.6*ramp(u,.06,.75):i===3?4-2*ramp(u,.22,.93):i===4?2:i===5?2+1.7*Math.sin(ramp(u,0,.78)*pi):4
  h=Math.round(h*100)/100
  let scale=i===0?82:62
  const O=i===0?[112,743]:[161,782],P=(x,y)=>[O[0]+scale*x,O[1]-scale*y]
  const U=P(2,1),V=P(4,h),Z=P(6,h+1)
  line(O[0]-30,O[1],656,O[1],sub+'75',2)
  line(O[0],O[1]+20,O[0],O[1]-scale*5.2,sub+'75',2)
  pathLine([O,U,Z,V],a+'99',3,[6,8],true,a+'38')
  arrow(...O,...V,b,7);arrow(...O,...U,a,8)
  math('u',U[0]+8,U[1]+30,36,a)
  math('v',V[0]-23,V[1]-31,36,b)
  mark(...Z,d,6)
  if(i===0){
    badge('a = '+num(h,2),501,356,b)
    badge('F = '+num(Math.abs(2*h-4),2),500,762,d)
    return
  }
  const corner=(x,sign)=>pathLine([[x+sign*17,307],[x,307],[x,429],[x+17*sign,429]],white,3)
  corner(114,1);corner(303,-1)
  for(const [x,y,k,col] of [[165,335,'2',a],[165,398,'1',a],[252,335,'4',b],[252,398,'a',b]]){
    math(k,x,y,44,col)
  }
  if(i===1)badge('a = '+num(h),480,370,b,27)
  if(i===2){
    line(143,320,274,413,a+'ad',7)
    if(u>.3)line(143,414,272,320,d+'c0',7)
    math('2 · a',449,337,39,a)
    layer(ramp(u,.32,.6),()=>math('− 4 · 1',467,403,39,d))
  }
  if(i>=3){
    math(i===5?'det A = '+num(2*h-4,2):'2a − 4 = 0',484,337,39,white)
    layer(i===3?ramp(u,.35,.7):1,()=>math(i===3&&u<.7?'2a = 4':i===5?'a = '+num(h,2):'a = 2',482,400,40,d))
    if(i>=4)badge('F = '+num(Math.abs(2*h-4),2),495,754,d,26)
    if(Math.abs(h-2)<.01)line(...P(-.6,-.3),...P(7,3.5),d,2,[7,8])
  }
}
module.exports={wurzeln,determinante}
