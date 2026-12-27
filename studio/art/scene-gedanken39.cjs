const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
const mono=(p,s,x,y,n,c,w=550)=>p.text(s,x,y,n,c,'center','mono',500,w)
function reellimag(p){
  const {i,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,axis}=p
  if(i<4){
    const labels=['z · z','(x + iy) · (x + iy)','i² = −1','Realteil und Imaginärteil']
    math(labels[i],360,334,46,white)
    for(let k=0;k<2;k++){
      math(['x','iy'][k],305+175*k,416,42,k?a:b)
      math(['x','iy'][k],158,496+116*k,42,k?a:b)
    }
    const cut=i===2?ramp(u,.28,.59):+(i>2)
    ;['x²','ixy','ixy','i²y²'].forEach((term,j)=>{
      const x=305+(j%2)*175,y=496+Math.floor(j/2)*116
      const real=j===0||j===3
      const c=real?b:a,hilite=(i===1&&(j===1||j===2))||(i===2&&j===3)
      const alpha=i===0?ramp(u,.1+j*.16,.33+j*.16):1
      box(x-82,y-52,164,104,14,ink,c+'64',2)
      layer(.2+.8*alpha,()=>{
        box(x-82,y-52,164,104,14,c+(hilite?'33':'11'),hilite?c:null,3)
        layer(j===3?1-cut:1,()=>math(term,x,y+14*(1-alpha),46,c))
        if(j===3)layer(cut,()=>math('−y²',x,y,46,c))
      })
    })
    if(i===3){
      ;[0,1].forEach(k=>{const x=k?498:220,c=k?a:b
        layer(ramp(u,k*.24,k*.24+.24),()=>{
          box(x-124,705,248,92,16,ink,c+'80')
          text(k?'Imaginärteil':'Realteil',x,730,24,sub)
          math(k?'2xy':'x² − y²',x,770,39,c)
        })
      })
    }else text(['Vier Produkte','Zwei gleiche Terme','Ein reeller Beitrag'][i],360,762,30,i===2?b:a)
  }else if(i===4){
    mono(p,'(x + I y)^2',360,350,41,white)
    arrow(360,391,360,451,a,5,14,ease(u*4))
    box(145,464,430,89,18,ink,a)
    mono(p,'ReIm[ … ]',360,510,36,a)
    layer(ramp(u,.28,.57),()=>{
      box(90,433,540,217,25,b+'0c',b,3)
      mono(p,'ComplexExpand[ … ]',360,601,36,b)
    })
    layer(ramp(u,.52,.86),()=>{
      arrow(360,654,360,701,b,4,14)
      math('{x² − y², 2xy}',360,753,49,white)
    })
  }else{
    const P=(x,y)=>[210+x*66,424-y*66],f=ramp(u,.12,.68)
    for(let k=0;k<=5;k++)line(...P(k,1),...P(k,-5),sub+'30',2)
    for(let j=-5;j<=1;j++)line(...P(-1,j),...P(5,j),sub+'30',2)
    arrow(...P(-1,0),...P(5.6,0),sub,3)
    arrow(...P(0,-5),...P(0,1.35),sub,3)
    text('Im',155,346,26,sub);text('Re',606,427,26,sub)
    arrow(...P(0,0),...P(2,-1),d,5,14)
    math('2 − i',408,481,33,d)
    line(...P(0,-4),...P(3,-4),a,3,[7,6]);line(...P(3,-4),...P(3,0),b,3,[7,6])
    arrow(...P(0,0),...P(3,-4),a,6,16,f)
    mark(...P(3*f,-4*f),a)
    math('3',408,387,34,b);math('−4',156,688,36,a)
    layer(ramp(u,.58,.82),()=>math('3 − 4i',511,687,42,white))
    mono(p,'{3, −4}',360,796,40,white)
  }
}
function normalweg(p){
  const {i,u,grid,a,b,d,sub,white,ink,box,arrow,pathLine,text,math,line,mark,dot,layer}=p
  const P=(x,y)=>[208+70*x,733-70*y],O=P(0,0),H=P(2.4,3.2),Q=P(0,5)
  grid()
  pathLine([P(-1,5.75),P(6.2,.35),P(6.45,.68),P(-.75,6.08)],a,2,[],true,a+'20')
  line(...P(-1,5.75),...P(6.2,.35),a,5)
  text('Wand',557,481,32,a)
  text('Start',143,774,26,sub);mark(...O,white,6)
  line(...O,...Q,b+'a0',3,[7,7])
  if(i>0){
    arrow(...O,...H,d,6,17,i===1?ramp(u,.05,.6):1)
    pathLine([P(2.4-.6*.37,3.2-.8*.37),P(2.4-1.4*.37,3.2-.2*.37),P(2.4-.8*.37,3.2+.6*.37)],white,3)
    mark(...H,d)
    math(i===1?'n':'4 m',375,648,39,d)
    if(i===1)text('Richtung',463,719,28,d)
  }
  if(i===0||i>=3){
    const f=i===0?.73*ramp(u,0,.8):i===5?ramp(u,.05,.64):i===3?ramp(u,0,.6):1
    arrow(...O,...Q,b,6,15,f)
    mark(...P(0,5*f),b,12)
    text(i===5?'5 m':'5 m/s',134,545,29,b)
    if(i===4||i===5){
      const f2=i===4?ramp(u,.1,.7):f
      line(...P(0,5*f2),...P(2.4*f2,3.2*f2),d,3,[6,7])
      mark(...P(2.4*f2,3.2*f2),d,7)
    }
    if(i===5)layer(ramp(u,.55,.72),()=>{dot(...Q,24,b+'41');text('Treffer',325,347,30,b)})
  }
  if(i===4||i===5){
    box(353,730,280,74,16,ink,d+'67')
    math(i===4?'4 m/s':num(ramp(u,.05,.64),2)+' s',493,767,39,d)
  }
  if(i===2)text('Senkrechter Abstand',461,778,28,d)
}
function spiegelebene(p){
  const {i,u,a,b,d,sub,white,ink,box,arrow,pathLine,text,math,line,mark,dot,layer,grid}=p
  grid()
  const P=(x,z)=>[360+44*(x-2),551-44*(z-3)],H=P(2,3),start=P(4,7),end=P(0,-1)
  pathLine([P(-4,6),P(8,0),P(8.6,1.2),P(-3.4,7.2)],a,2,[],true,a+'12')
  line(...P(-4,6),...P(8,0),a,5)
  text('E',144,396,35,a)
  text('Schnitt bei y = 3',197,324,26,sub)
  line(...start,...end,sub+'7f',3,[8,9])
  mark(...start,b,12)
  math('P',500,370,38,b)
  if(i===0){dot(...end,13,b+'4a');math('?',222,738,44,sub)}
  if(i>0&&i<4){
    arrow(...H,...P(3,5),d,6,16,i===1?ramp(u,.05,.48):1)
    math('n',445,466,37,d)
    const s=['','(1, 0, 2)','18 − 8 = 10','10 / 5 = 2'][i]
    box(105,688,510,96,20,ink,d+'79');math(s,360,736,46,d)
  }
  if(i>2){
    pathLine([P(2-.48,3+.24),P(2-.24,3+.72),P(2+.24,3+.48)],white,3)
    mark(...H,a,8);math('H',303,582,38,a)
  }
  if(i>3){
    const r=i===4?ramp(u,.06,.64):1,s=i<5?0:ramp(u,.06,.64)
    arrow(...start,...H,b,6,17,r);arrow(...H,...end,d,6,17,s)
    mark(...P(4-2*r-2*s,7-4*r-4*s),i===4?b:d,11)
    math('−2n',512,466,37,b)
    if(i===5)layer(ramp(u,.3,.59),()=>{math('−2n',407,685,37,d);math('P′',208,736,41,d)})
    math(i===4?'H = (2, 3, 3)':'P′ = (0, 3, −1)',446,797,35,white)
  }
}
function bruchrest(p){
  const {i,u,a,b,d,white,sub,ink,box,arrow,pathLine,text,math,line,mark,dot,layer,grid}=p
  if(i===0){
    grid()
    math('x³ + 1',360,405,68,a)
    line(216,463,504,463,white,4)
    math('x − 2',360,524,68,b)
    ;[[194,a,'Polynom'],[522,d,'Rest']].forEach(([x,c,word],j)=>{
      const f=ramp(u,.18+.18*j,.52+.18*j)
      arrow(360,589,x,680,c,4,14,f)
      layer(f,()=>{box(x-130,695,260,90,19,ink,c);text(word,x,740,34,c)})
    })
  }else if(i<=2){
    text('Ein Aufruf, zwei Ergebnisse',360,337,32,white)
    box(57,405,606,156,20,ink,a+'95')
    mono(p,'PolynomialQuotientRemainder[',360,451,32,a,566)
    const inputs=[['x^3 + 1',210,a],['x - 2',407,b],['x',555,d]]
    inputs.forEach(([s,x,c],j)=>{
      const f=i===1?0:ramp(u,.02+j*.27,.22+j*.27)
      mono(p,i===1?'…':s,x,512,34,i===1?sub:c,169)
      if(j!==2)mono(p,',',j===0?300:484,512,33,sub)
      layer(f,()=>{line(x,542,x,625,c,3);dot(x,628,6,c);text(['Zähler','Nenner','Variable'][j],x,683,29,c)})
    })
    mono(p,']',603,512,36,a)
    if(i===1){
      arrow(360,566,360,664,a,4,14,ramp(u,.12,.55))
      layer(ramp(u,.4,.7),()=>mono(p,'{Quotient, Rest}',360,724,40,white))
    }
  }else{
    mono(p,'{4 + 2 x + x², 9}',360,361,46,white)
    const f=i===3?ramp(u,.1,.48):1
    arrow(292,402,253,496,a,4,14,f)
    arrow(541,402,541,496,d,4,14,i===3?ramp(u,.42,.79):1)
    box(77,509,341,94,17,ink,a);box(457,509,169,94,17,ink,d)
    math('x² + 2x + 4',247,558,44,a);math('9',541,558,49,d)
    if(i===3){text('Ganzer Anteil',247,660,29,a);text('Rest',541,660,29,d)}
    if(i===4){
      math('x − 2 = 0',245,659,40,b)
      arrow(377,662,447,662,b,4,13,ramp(u,0,.4))
      math('x = 2',528,662,40,b)
      layer(ramp(u,.36,.78),()=>math('2³ + 1 = 8 + 1 = 9',360,755,45,d))
    }
    if(i===5){
      const f=ramp(u,.04,.62)
      math('x² + 2x + 4',246,724,44,a)
      math('+',415,724,46,white)
      math('9',539,lerp(557,676,f),45,d)
      line(467,723,611,723,white,4)
      math('x − 2',539,770,42,b)
    }
  }
}
function monoton(p){
  const {i,u,a,b,d,sub,white,ink,box,arrow,pathLine,text,math,line,mark,dot,layer,axis,plot}=p
  const P=axis(359,548,123,74,2.1,2.76)
  const fun=i===5?x=>Math.min(x,0)+Math.max(0,x-1):x=>x**3
  const xy=x=>P(x,fun(x))
  const span=i===5?2.05:1.35
  plot(xy,-span,span,160,a,7,i===0?ramp(u,0,.76):1,true)
  if(i===0){
    const t=-span+2*span*ramp(u,0,.76)
    mark(...xy(t),a,10)
    text('Eine flache Stelle',360,799,30,white)
  }
  if(i===1||i===2){
    const t=i===1?lerp(-1,1,ramp(u,.04,.94)):lerp(1,0,ramp(u,.02,.56))
    const m=3*t*t,span=1.03/Math.max(1,m)
    line(...P(t-span,t**3-span*m),...P(t+span,t**3+span*m),b,5)
    mark(...xy(t),b,10)
    text('Steigung',214,807,29,sub)
    math(num(m,2),464,807,42,b)
  }
  if(i===3){
    const t=lerp(-1.16,1.16,ramp(u,.05,.92))
    line(...P(-.76,0),...P(.76,0),sub,3,[7,6])
    mark(...xy(t),b,13)
    for(let k of [-1,1]){mark(...xy(k),d,6);math(k>0?'1':'−1',359+123*k,548+30*k,26,d)}
    text('Beide Äste steigen',360,802,31,white)
  }
  if(i===4||i===5){
    const start=i===4?lerp(-1.13,.13,ramp(u,.04,.9)):0,end=i===4?start+.9:1
    ;[start,end].forEach((x,j)=>{
      const point=xy(x),c=j?d:b
      line(...point,...P(x,-2.36),c+'88',3,[6,8])
      line(...point,...P(-1.94,fun(x)),c+'88',3,[6,8])
      mark(...point,c,10)
      math(i===5?String(j):j?'b':'a',point[0],756,35,c)
    })
    if(i===5)line(...P(0,0),...P(ramp(u,.05,.6),0),d,6)
    math(i===5?'g(0) = g(1)':'f(a) < f(b)',360,813,38,white)
  }
}
module.exports={reellimag,normalweg,spiegelebene,bruchrest,monoton}
