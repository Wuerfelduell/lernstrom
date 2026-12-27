const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function fallzeit({i,u,t,a,b,d,ink,sub,white,grid,math,text,box,line,arrow,mark,dot,arc,plot,layer}){
  grid()
  const t0=Math.acosh(Math.exp(10)),h=t=>80-8*Math.log(Math.cosh(t))
  const pos=t=>[360+24*t,656-3.63*h(t)]
  const trace=i===0?ramp(u,.02,.94):1
  for(let k=0;k<=4;k++){
    const y=656-k*72.6
    line(86,y,637,y,white+'18',2)
    if(k>0)text(k*20,337,y,23,sub,'right','mono')
  }
  arrow(360,699,360,301,sub,2,13)
  text('h',337,319,25,white)
  arrow(73,656,663,656,sub,3,14)
  text('t',648,683,26,white)
  text('0',345,683,24,sub)
  if(i>=3)layer(i===3?ramp(u,.15,.65):i===4?1:.22,()=>{
    plot(x=>pos(-x),0,t0,100,d,5)
    mark(...pos(-t0),d)
    text('−10,69',118,700,25,d)
  })
  plot(pos,0,t0,112,b+'45',4)
  plot(pos,0,t0,112,b,6,trace,true)
  const [x,y]=pos(t0*trace)
  if(i===0||i===1){
    const c=i===0?y:656
    line(596,365,596,656,sub,2,[7,9])
    dot(596,c-15,16,b,true);dot(591,c-21,4,white)
    line(552,657,640,657,b,6)
    if(i===0)line(x,y,570,c,a,2,[9,8])
  }
  mark(x,y,a)
  if(i>=1)text(i<5?'t gesucht':'10,69',593,700,25,b)
  if(i===4){
    const q=ramp(u,.3,.68)
    line(86,638,119,671,d,5*q);line(119,638,86,671,d,5*q)
  }
  const eq=['Start bei 80','h(t) = 0','80 / 8 = ln(cosh t)','exp(ln(cosh t)) = e¹⁰','t ≥ 0','t ≈ 10,6931'][i]
  box(94,755,532,70,23,ink,b+'60')
  math(eq,360,793,37,b)
}
function tempowechsel({i,u,t,a,b,d,sub,ink,white,text,grid,arrow,plot,line,math,mark,box,layer}){
  grid()
  const limit=Math.atanh(.5), x=i===0?2.45*ramp(u,0,.98):i===1?lerp(2.45,limit,ramp(u,.08,.77)):limit
  const X=t=>111+201*t,V=t=>8*Math.tanh(t),A=t=>8*(1-Math.tanh(t)**2),Y=v=>687-39*v
  for(let k=0;k<=8;k+=2){
    line(111,Y(k),630,Y(k),k===8?b+'75':white+'21',2,k===8?[8,7]:[])
    text(k,86,Y(k),25,sub)
  }
  arrow(111,687,111,323,sub,3,13);arrow(111,687,652,687,sub,3,13)
  text('t',636,713,23,sub)
  text('Tempo',225,321,29,a)
  if(i>=2)text('Beschleunigung',477,321,29,b)
  plot(t=>[X(t),Y(V(t))],0,2.52,150,a,6,1,true)
  if(i>=1){
    const dx=Math.min(.57,x),xp=Math.min(2.6,x+.66)
    line(X(x-dx),Y(V(x)-A(x)*dx),X(xp),Y(V(x)+A(x)*(xp-x)),d,4)
  }
  line(X(x),Y(V(x)),X(x),Y(0),white+'99',2,[5,6])
  mark(X(x),Y(V(x)),a)
  if(i>=2)layer(i===2?ramp(u,.04,.45):1,()=>{
    plot(t=>[X(t),Y(A(t))],0,2.52,150,b,6)
    line(X(x),Y(V(x)),X(x),Y(A(x)),white+'99',2,[5,6])
    mark(X(x),Y(A(x)),b)
    if(i>2){
      line(111,Y(6),X(x),Y(6),b,3,[4,6])
      line(111,Y(4),X(x),Y(4),a,3,[4,6])
    }
    if(i===5)mark(111,Y(8),b)
  })
  box(89,753,245,65,21,a+'19',a+'70')
  math('v = '+num(V(x)),211,788,35,a)
  box(375,753,254,65,21,(i<4?sub:b)+'19',(i<4?sub:b)+'70')
  math('a = '+(i<4?'?':num(A(x))),502,788,35,i<4?white:b)
}
function randtest({i,u,a,b,d,white,ink,sub,line,text,mark,plot,grid,box,arrow,layer,math}){
  grid()
  const F=x=>x*x*x-3*x,P=x=>[310+x*98,608-14.15*F(x)],pts=[-2,-1,1,3]
  for(let k=0;k<=18;k+=6){
    line(90,608-14.15*k,630,608-14.15*k,white+'23',2)
    if(k)text(k,284,608-14.15*k,23,sub)
  }
  arrow(310,667,310,306,sub,2,13);arrow(84,608,646,608,sub,2,13)
  text('t',633,636,23,sub)
  const [x,y]=plot(P,-2,3,180,a,6,i===0?ramp(u,.02,.86):1,true)
  if(i===0)mark(x,y,a)
  if(i===1){
    const z=lerp(-1.6,1.6,ramp(u,.07,.9)),[X,Y]=P(z),m=3*z*z-3
    line(X-53,Y+53*m*14.15/98,X+53,Y-53*m*14.15/98,d,4)
    mark(X,Y,d)
  }
  for(const [j,z] of pts.entries()){
    const [X,Y]=P(z),inside=j===1||j===2,sel=inside?i>=2:i>=3
    const c=!sel?sub:i===5&&F(z)===-2?d:inside?b:a
    if(z===3)line(X,Y,X,608,c+'85',2,[7,7])
    if(inside&&i===2)line(X-37,Y,X+37,Y,b,5)
    if(sel)mark(X,Y,c)
    text(num(z),X,678,25,c)
    const xx=164+j*132
    box(xx-55,725,110,87,18,c+'18',sel?c+'8f':white+'36')
    text('t = '+num(z),xx,749,22,c)
    const show=i>3||i===3&&u>.15+j*.17
    math(show?num(F(z)):'?',xx,789,34,show?white:sub)
    if(i>=4&&z===3)layer(ramp(u,0,.5),()=>{
      text('Maximum',505,341,26,a)
      arrow(536,365,X-18,Y+3,a,3,10)
    })
  }
  math('f',73,786,31,sub)
}
function sarrus({i,u,a,b,d,white,sub,ink,c,grid,box,line,pathLine,text,math,arrow,layer}){
  grid()
  const vals=[[1,2,0],[3,1,2],[2,0,1]],w=i===0?0:i===1?ramp(u,0,.4):1
  const X=j=>236-124*w+122*j,Y=k=>395+k*110,copy=i===0?0:i===1?ramp(u,.39,.61):1
  const up=i===3
  const q=(i===2||i===3)?sat(u*1.48):0
  if(i===1||i>1)line(X(2)+61,332,X(2)+61,678,sub+'7f',2,[7,8])
  for(let j=0;j<5;j++)for(let k=0;k<3;k++){
    layer(j<3?1:copy,()=>box(X(j)-39,Y(k)-39,78,78,17,j>2?a+'17':ink,white+'44',2))
  }
  if(i===2||i===3)for(let k=0;k<3;k++){
    let p=sat(3*q-k),col=up?d:b
    if(p>0){
      const x=X(k),y=Y(up?2:0),dx=244,dy=up?-220:220
      line(x,y,x+dx*p,y+dy*p,col+'45',51)
      arrow(x,y,x+dx*p,y+dy*p,col,4,19)
    }
  }
  for(let j=0;j<5;j++)for(let k=0;k<3;k++)layer(j<3?1:copy,()=>{
    const x=X(j),y=Y(k)
    box(x-21,y-27,42,54,10,ink)
    math(vals[k][j%3],x,y+3,45,j>2?a:white)
  })
  for(let z of [-1,1]){
    let x=z===1?X(2)+52:X(0)-52
    pathLine([[x-z*16,338],[x,338],[x,672],[x-z*16,672]],white,3)
  }
  const sums=['3 × 3','1   2   3     →     1   2   3   1   2','1  +  8  +  0  =  9','0  +  0  +  6  =  6','9  −  6  =  3','det A  =  3'][i]
  box(88,734,544,79,20,ink,(up?d:b)+'8b')
  math(sums,360,777,42,up?d:b,490)
}
function vorzeichen({i,u,a,b,d,ink,white,sub,grid,box,line,text,math,dot,arc,arrow,mark,layer}){
  grid()
  if(i<=1){
    const Y=489
    for(const k of [-1,1]){
      const y=Y+56*k
      math(k===-1?'(x + 2)':'(x − 3)',239,y,51,k<0?white:i?d:white)
      math('(x − 4)',462,y,51,i?d:a)
      if(i===1)layer(ramp(u,.32,.88),()=>line(384,y+32,541,y-31,a,5))
    }
    line(128,Y,587,Y,white,4)
    if(i===1)math('3 und 4 ausgeschlossen',360,648,39,d)
  }else{
    const rows=[['x + 2','−','+','+','+'],['x − 3','−','−','+','+'],['Bruch','+','−','+','+']]
    for(const [j,row] of rows.entries()){
      const y=369+99*j
      text(row[0],131,y,29,j===2?white:sub)
      for(let k=1;k<=4;k++){
        const x=156+k*104,plus=row[k]==='+',col=j<2?white:plus?b:d
        const glow=plus&&j===2&&i>=3
        box(x-42,y-39,84,78,14,glow?b+'22':ink,col+'64')
        layer(j<2||i>2?1:ramp(u,.29,.62),()=>math(row[k],x,y+2,46,col))
      }
    }
    for(const [k,v] of [-2,3,4].entries()){
      const x=312+k*104
      text(num(v),x,647,29,k===0?b:d)
      line(x,316,x,609,sub+'58',2,[6,8])
    }
  }
  const Y=732
  arrow(68,Y,658,Y,sub,3,15)
  if(i>=3){
    for(let [x0,x1] of [[85,312],[416,520],[520,640]])line(x0,Y,lerp(x0,x1,i>3?1:ramp(u,.07,.48)),Y,b,9)
    arrow(123,Y,70,Y,b,5,16);arrow(600,Y,653,Y,b,5,16)
  }
  for(const [k,v] of [-2,3,4].entries()){
    const x=312+k*104
    if(i<1||i<2&&k===0)continue
    dot(x,Y,13,k===0&&i>=3?b:ink)
    arc(x,Y,13,0,tau,k===0?b:d,4)
    if(k===2&&i===5)arc(x,Y,23+5*Math.sin(2*tau*u),0,tau,d+'a5',3)
    text(num(v),x,786,29,k===0?b:d)
  }
}
module.exports={fallzeit,tempowechsel,randtest,sarrus,vorzeichen}
