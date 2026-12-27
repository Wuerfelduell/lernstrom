const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
const sin=Math.sin,cos=Math.cos
function doppelwinkel({i,u,intro,a,b,d,white,sub,ink,text,math,plot,mark,arrow,dot,line,badge,layer,box,grid,arc}){
  grid()
  const P=(x,y)=>[360+87*x,543-152*y]
  if(i<2){
    arrow(62,543,663,543,sub,2,12);arrow(360,732,360,340,sub,2,12)
    text('sin(x)',168,315,31,a);text('cos(2x)',534,315,31,b)
    for(const [x,lab] of [[-pi,'−π'],[-pi/2,'−π/2'],[pi/2,'π/2'],[pi,'π']]){
      const [X]=P(x,0);line(X,535,X,551,sub,2);math(lab,X,585,25,sub)
    }
    const f=i?1:.08+.92*ramp(u,0,.7)
    plot(x=>P(x,sin(x)),-pi,pi,160,a,5,f,true)
    plot(x=>P(x,cos(2*x)),-pi,pi,190,b,5,f,true)
    const xs=[-pi/2,pi/6,5*pi/6]
    for(const x of xs)layer(i?.78:ramp(f,(x+pi)/tau-.03,(x+pi)/tau+.055),()=>mark(...P(x,sin(x)),white,8))
    if(i===1)layer(intro,()=>{box(114,736,492,70,19,ink,b+'8c');math('cos²(x) − sin²(x) = 1 − 2 sin²(x)',360,772,32,b,459)})
    else badge('GLEICHE HÖHE',360,778,white)
  }else if(i<4){
    const stages=i===2?['1 − 2 sin²(x) = sin(x)','u = sin(x)','1 − 2u² = u','2u² + u − 1 = 0']:['2u² + u − 1 = 0','(2u − 1)(u + 1) = 0','2u − 1 = 0     oder     u + 1 = 0','u = ½     oder     u = −1']
    for(let k=0;k<4;k++){
      const v=k?ease((u-(k-1)*.25-.09)*4.5):1,y=356+130*k+14*(1-v)
      const color=[white,a,b,a][k]
      layer(v,()=>{if(k)arrow(360,y-73,360,y-50,sub,3,11)
        box(75,y-42,570,84,20,ink+'db',color+'65')
        math(stages[k],360,y,41,color,526)})
    }
  }else{
    const R=183,cx=360,cy=549,C=t=>[cx+R*cos(t),cy-R*sin(t)]
    arrow(95,cy,628,cy,sub,2,12);arrow(cx,771,cx,302,sub,2,12)
    arc(cx,cy,R,0,tau,'#849cc998',4)
    line(109,cy-R/2,610,cy-R/2,a,3,[9,8])
    for(const [k,theta,label] of [[0,pi/6,'π/6'],[1,5*pi/6,'5π/6'],[2,-pi/2,'−π/2']]){
      const v=k===2?(i===4?0:ease(u*2.7)):i===5?1:ease((u-k*.32)*2.65),color=k===2?b:a
      layer(v,()=>{
        arc(cx,cy,42+18*k,0,-theta*v,color,4,theta>0)
        arrow(cx,cy,...C(theta),color,4,16,v)
        if(v>.9)mark(...C(theta),color,10)
        const [X,Y]=C(theta)
        badge(label,X+(k===0?48:k===1?-48:0),Y+(k===2?49:-46),color,25)
      })
    }
    text('½',113,cy-R/2-29,30,a)
    if(i===5)layer(ramp(u,.28,.61),()=>{line(115,cy+R,605,cy+R,b,3,[9,8]);text('−1',113,cy+R-29,26,b)})
    else badge('ZWEI SCHNITTPUNKTE',360,786,a,23)
  }
}
function einmal({i,u,intro,a,b,d,white,sub,ink,grid,text,math,mark,line,arrow,layer,box,plot,badge,arc}){
  grid()
  const P=(x,y)=>[250+114*x,523-33*y],vals=[-1,2,2]
  arrow(62,523,659,523,sub,2,14);arrow(250,666,250,316,sub,2,14)
  for(const x of [-1,0,1,2,3]){
    line(...P(x,-.18),...P(x,.18),sub,2)
    math(x===-1?'−1':String(x),P(x,0)[0]-(x===0?19:0),558,27,sub)
  }
  plot(x=>P(x,(x-2)**2*(x+1)),-1.34,3.15,190,a,5,i?1:.08+.92*ease(u*1.35),true)
  if(i===3){
    const x=lerp(-1.28,3,ramp(u,.04,.94))
    mark(...P(x,(x-2)**2*(x+1)),white,11)
    layer(1-ramp(u,.32,.5),()=>badge('SCHNITT',136,340,a))
    layer(ramp(u,.46,.61),()=>{badge('BERÜHRUNG',483,340,b);line(395,523,559,523,b,5)})
  }else{
    mark(...P(-1,0),a,8);mark(...P(2,0),b,8)
    if(i===1)badge('x /. Solve[p == 0, x]',458,330,white,22)
    if(i===4)badge('Union',460,331,b,26)
    if(i===5)badge('Length → 2',456,330,white,24)
  }
  const f=i<4?0:i===4?ramp(u,.15,.78):1
  for(let k=0;k<3;k++){
    const tone=k?b:a, x=lerp(187+173*k,k?463:257,f)
    const v=i===2?ease((u-k*.2)*2.7):1
    layer(v*(k!==2?1:1-ramp(f,.7,1)),()=>{
      const S=P(vals[k],0)
      if(i!==3&&i!==1)line(S[0]+(k===2?19:-12),582,x,678,tone+'9a',3,[7,7])
      box(x-58,684,116,91,20,ink,tone,3)
      math(k?'2':'−1',x,731,54,tone)
    })
  }
  if(i===2)layer(ramp(u,.59,.9),()=>{arc(478,523,26,0,tau,b,3);badge('2 ×',538,448,b)})
}
function restzyklus({i,u,t,intro,a,b,d,sub,white,ink,grid,text,math,line,box,mark,arrow,badge,layer,arc,pathLine}){
  grid()
  if(i===0){
    badge('DEZIMAL',360,332,sub,22)
    math('0,4',360,432,102,white)
    arrow(360,507,360,573,a,5,16,ease(u*3))
    for(let k=0;k<8;k++){
      const x=117+k*70, v=ramp(u,k*.055+.05,k*.055+.4)
      layer(v,()=>{box(x-30,603,60,79,14,ink,k===7?b:a+'88')
      text(k===7?'?':String((Math.floor(t*4)+k)%2),x,643,39,k===7?b:a,'center','mono')})
    }
    badge('WANN ENDET DER BRUCH?',360,766,b,23)
    return
  }
  const bits='0110',r=['0,4','0,8','0,6','0,2','0,4']
  text('REST',154,320,22,sub,'center','mono');text('MAL ZWEI',353,320,22,sub,'center','mono');text('BIT',560,320,22,sub,'center','mono')
  for(let k=0;k<4;k++){
    const Y=383+81*k,active=i===k+1,col=bits[k]==='1'?a:b
    const v=i>k+1?1:i===k+1?ramp(u,.14,.68):0
    box(80,Y-34,559,68,16,active?col+'24':'#0e192bd1',active?col+'a2':'#7289ac38',2)
    if(k===0||i>k)math(r[k],154,Y,37,active?white:sub)
    else text('·',154,Y,27,sub)
    layer(v,()=>{
      arrow(219,Y,265,Y,sub,3,12)
      math(['0,8','1,6','1,2','0,4'][k],348,Y,39,white)
      arrow(431,Y,489,Y,col,3,13)
      box(530,Y-27,60,54,13,col+'23',col,2)
      text(bits[k],560,Y,35,col,'center','mono',600)
    })
  }
  if(i>=4)layer(i>4?1:ramp(u,.52,.9),()=>{
    pathLine([[80,626],[53,626],[53,383],[70,383]],b,3)
    arrow(57,383,82,383,b,3,12)
  })
  box(76,687,568,99,23,ink,'#52729e93')
  math('0,',134,738,46,white)
  for(let j=0;j<8;j++){
    const x=203+51*j+(j>3?22:0)
    const v=j<4?(i>j+1?1:i===j+1?ramp(u,.54,.88):0):i===5?ramp(u,(j-4)*.14,.28+(j-4)*.14):0
    text(v>.05?bits[j%4]:'·',x,739,44,v>.05?(bits[j%4]==='1'?a:b):sub,'center','mono')
  }
  if(i===5)layer(ramp(u,.63,.94),()=>{line(185,705,378,705,white,3);text('…',604,738,30,white)})
}

function achsmoment({i,u,t,intro,a,b,d,white,sub,ink,text,math,plot,mark,arrow,dot,line,badge,layer,box,grid,arc,pathLine}){
  grid()
  if(i<3){
    const P=(x,y,z)=>[174+95*(.8*x+.6*y),521+95*(.36*x-.48*y-.8*z)]
    for(let k=0;k<=4;k++){line(...P(k,0,0),...P(k,3,0),'#a6b8eb34',2);line(...P(0,k*.75,0),...P(4,k*.75,0),'#a6b8eb34',2)}
    const O=P(0,0,0),L=P(4,0,0)
    arrow(...O,...P(0,0,2.4),sub,3,12)
    text('z',145,339,26,sub,'center','mono')
    arrow(...O,...P(0,4.2,0),sub,3,12)
    text('y',454,319,26,sub,'center','mono')
    arrow(...O,...P(5.3,0,0),sub,3,12)
    text('x',609,694,26,sub,'center','mono')
    const E=P(4*(i?1:.13+.87*ease(u*1.6)),0,0)
    line(...O,...E,'#060e1f',27);line(...O,...E,a,18)
    line(O[0],O[1]-3,E[0],E[1]-3,white+'a8',3)
    mark(...E,a,9);mark(...O,white,12)
    badge('2 m',306,643,a)
    if(i>0){
      arrow(...L,...P(4,0,-1.92),b,8,24,i===1?ease(u*2.15):1)
      badge('10 N',557,768,b)
    }
    if(i===2){
      const p=ease(u*1.7)
      arrow(...O,...P(0,3.54,0),d,8,22,p)
      layer(p,()=>badge('20 Nm',500,414,d))
    }
    if(i<2)badge('HEBELARM',322,776,white,21)
  }else{
    const X=119,Y=720,S=21.5, P=(y,z)=>[X+S*y,Y-S*z]
    arrow(X-57,Y,647,Y,sub,2,13); arrow(X,Y+44,X,306,sub,2,13)
    text('y',643,Y+29,25,sub,'center','mono');text('z',93,312,25,sub,'center','mono')
    const q=.6,r=.8,F=P(20,0),H=P(12*q,12*r),E=P(23*q,23*r)
    line(...P(-2*q,-2*r),...E,white+'83',3,[8,7])
    const scale=i===3?lerp(17,9,ramp(u,.29,.69)):9
    arrow(X,Y,...P(q*scale,r*scale),a,6,17)
    badge('Achse',492,343,a,22)
    if(i===3){
      const [x,y]=P(q*scale,r*scale),end=P(q*scale,0)
      line(x,y,...end,b,3,[7,7]);line(X,Y,...end,b,5)
      math(u<.5?'3':'3/5',(X+x)/2,Y+40,30,b)
      math(u<.5?'4':'4/5',x+45,(Y+y)/2,30,b)
      math(u<.5?'5':'1',(X+x)/2-37,(Y+y)/2-8,34,a)
      badge('y-z-Ebene',498,474,white,22)
    }else{
      const k=i===4?ramp(u,.15,.78):1,L=[lerp(F[0],H[0],k),lerp(F[1],H[1],k)]
      arrow(X,Y,...F,d,7,21)
      badge('20 Nm',456,Y+47,d,22)
      line(...F,...L,white,3,[8,7])
      mark(...L,b,7)
      layer(k,()=>{
        arrow(X,Y,...H,b,7,22)
        const [x,y]=H
        pathLine([[x+14*q,y-14*r],[x+14*q+14*r,y-14*r+14*q],[x+14*r,y+14*q]],white,3)
        badge('12 Nm',196,418,b)
      })
      if(i===5)layer(ramp(u,.58,.94),()=>{arrow(...E,...P(13*q,13*r),a,7,21);badge('−12 Nm',514,431,a,23)})
    }
    mark(X,Y,white,7)
  }
}
function hauptwinkel({i,u,intro,a,b,d,white,sub,ink,text,math,plot,mark,arrow,dot,line,badge,layer,box,grid,arc,pathLine}){
  grid()
  const X=360,Y=539,R=181,P=(th,r=R)=>[X+r*cos(th),Y-r*sin(th)]
  arrow(86,Y,640,Y,sub,2,12);arrow(X,775,X,306,sub,2,12)
  text('Re',627,Y+30,22,sub);text('Im',329,314,22,sub)
  arc(X,Y,R,0,tau,'#829dc997',4)
  const p=[pi/3,pi,5*pi/3], col=[a,b,d]
  if(i<2){
    const v=i===0?1:ramp(u,0,.72)
    arc(X,Y,81,0,-pi*v,b,5,true);arrow(X,Y,...P(pi*v),b,5,17)
    mark(...P(pi),b,10)
    badge('−1',153,484,b)
    math('π',X-7,407,42,b)
    if(i===0)for(let k=0;k<3;k++){
      const point=P(tau*k/3+.9*u+.05)
      dot(...point,20,ink);text('?',...point,25,white)
    }
    else badge('Betrag = 1',360,775,white)
  }else{
    const step=i===2?0:i===3?2*ramp(u,.06,.87):2
    const base=i===2?lerp(pi,pi/3,ramp(u,.03,.7)):pi/3
    for(let k=0;k<3;k++){
      if(k>Math.floor(step+.00001))break
      const angle=k===0?base:p[k],point=P(angle)
      if(k>0)line(...P(p[k-1]),...point,white+'a6',3)
      if(k===2)line(...P(p[0]),...point,white+'a6',3)
      arrow(X,Y,...point,col[k],4,17)
      mark(...point,col[k],10)
      if(i!==2||u>.65){
        const label=k===0?'π/3':k===1?'π':(i===3||i===4&&u<.54)?'5π/3':'−π/3'
        const [xx,yy]=P(p[k],234)
        if(k===1)badge(label,xx,yy-43,col[k],24)
        else badge(label,xx+46,yy,col[k],24)
      }
    }
    if(i===2)arc(X,Y,67,0,-base,a,5,true)
    if(i===3){
      const pos=pi/3+step*tau/3
      arc(X,Y,R+14,-pi/3,-pos,white,4,true)
      mark(...P(pos),white,7)
      badge('120° je Schritt',283,789,white,20)
    }
    if(i===4){
      const next=lerp(5*pi/3,-pi/3,ramp(u,.15,.82))
      arc(X,Y,R-42,0,-next,d,5,next>0)
      mark(...P(next,R-42),d,8)
    }
    if(i===5)badge('−π < φ ≤ π',268,785,white,23)
  }
  dot(X,Y,5,white)
}
function preisgrenze({i,u,a,b,d,white,sub,ink,text,math,plot,mark,arrow,dot,line,badge,layer,box,grid,arc,pathLine,clip}){
  grid()
  const demand=i<2,U=p=>demand?(p-6)**2:p*(p-6)**2, P=(p,v)=>[89+67*p,688-v*8.15]
  const color=demand?a:b
  const head=demand?'Stückzahl':'Umsatz'
  text(head,91,309,28,color,'left','body',700)
  arrow(71,688,665,688,sub,2,12)
  arrow(89,710,89,347,sub,2,12)
  for(const k of [1,2,3,4,5,6,7,8]){
    const [x,y]=P(k,0)
    line(x,y-5,x,y+7,sub,2);math(k,x,y+32,25,k===6?a:sub)
  }
  text('Preis',658,754,23,sub,'right')
  box(89,353,402,335,0,color+'0b')
  line(...P(6,0),...P(6,41),a,3,[7,8])
  if(i===1||i===5){
    const max=i===1?8.3:8.19
    plot(p=>P(p,U(p)),6,max,72,'#e28f96',4,i===1?ramp(u,.18,.72):ramp(u,.35,.9))
    const [x,y]=P(max,U(max))
    if(i===5)layer(ramp(u,.86,1),()=>arrow(x-11,y+74,x,y,'#e28f96',4,13))
    layer(ramp(u,.58,.79),()=>text('außerhalb',571,332,20,'#ffc5c6'))
  }
  if(i===2)plot(p=>P(p,(p-6)**2),0,6,100,a+'8f',3)
  const f=i===0?ease(u*1.18):i===2?ease(u*1.5):1
  plot(p=>P(p,U(p)),0,6,180,color,6,f,true)
  const at=i===0?6*f:i===1?6:i===2?6*f:i===3?lerp(6,2,ramp(u,0,.84)):2
  const hit=P(at,U(at))
  line(...hit,...P(at,0),white+'89',3,[6,6])
  mark(...hit,white,9)
  if(i>=4){
    line(...P(0,32),...P(2,32),b,3,[6,6])
    math('32',60,P(0,32)[1],23,b)
    badge('2 × 16 = 32',320,378,b,23)
  }
  if(i===5){mark(...P(6,0),a,9);mark(...P(0,0),a,9)}
  const labels=['q(p) = (6 − p)²','0 ≤ p ≤ 6','Preis × Stückzahl','{U, 0 <= p <= 6}','Maximum bei p = 2','Ränder prüfen']
  badge(labels[i],314,786,color,23)
}
module.exports={doppelwinkel,einmal,restzyklus,achsmoment,hauptwinkel,preisgrenze}
