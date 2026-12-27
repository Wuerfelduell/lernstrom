const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
function strahl(p){
  const {i,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot}=p
  const O=[360,684],P=[156,378],Q=[564,378]
  grid()
  box(66,685,588,26,6,a+'1c',a+'77',2)
  for(let x=69;x<633;x+=24)line(x,709,x+21,687,a+'60',2)
  line(66,684,654,684,a,5)
  text('Spiegel',162,754,28,sub)
  text('P',121,350,34,b)
  text('O',354,751,30,white)
  line(360,303,360,676,sub,3,[9,8])
  text('Lot',398,325,25,sub)
  if(i>=2&&i<5){
    const alpha=i===2?ramp(u,.02,.4):1
    layer(alpha,()=>{
      arrow(...P,360,378,a,5,15)
      arrow(360,378,...O,d,5,17,i===2?ramp(u,.31,.7):1)
      math('+2',240,335,31,a);math('−3',407,535,32,d)
    })
  }
  const f=i===0?ramp(u,0,.65):1
  arrow(...P,...O,b,7,19,f);mark(...P,b,9)
  if(i===0){mark(lerp(P[0],O[0],f),lerp(P[1],O[1],f),b,7);math('?',534,474,75,a)}
  if(i===1||i===2)math('v',216,548,42,b)
  mark(...O,white,7)
  if(i===3||i===4){
    const f=i===3?ramp(u,.06,.7):1
    arrow(...O,564,684,d,6,17,f)
    math('+2',550,752,32,d)
    if(i===4){
      arrow(564,684,...Q,d,5,15,ramp(u,.05,.54))
      math('+3',603,523,31,d)
    }
  }
  if(i>=4){
    const f=i===4?ramp(u,.22,.75):1
    arrow(...O,...Q,a,7,19,f)
    mark(lerp(O[0],Q[0],f),lerp(O[1],Q[1],f),a,8)
    math('r',491,407,42,a)
  }
  if(i===5){
    const h=Math.atan2(2,3),v=ramp(u,.02,.56)
    arc(...O,112,-pi/2-h*v,-pi/2,b,6)
    arc(...O,112,-pi/2,-pi/2+h*v,a,6)
    math('α',310,522,36,b);math('α',410,522,36,a)
    math('∣v∣ = ∣r∣',537,756,34,white)
  }
}
function impedanz(p){
  const {i,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot}=p
  if(i<=2){
    line(88,494,176,494,white,5)
    line(544,494,632,494,white,5)
    for(let k=0;k<2;k++){
      const c=k?a:b,y=k?583:402
      pathLine([[176,494],[176,y],[251,y]],c,5);pathLine([[469,y],[544,y],[544,494]],c,5)
      const active=i!==0||k===0||u>.35
      box(251,y-44,218,88,14,ink,c,4)
      math(k?'2i Ω':'2 Ω',360,y,47,active?c:sub)
      layer(ramp(u,.07+.22*k,.24+.22*k),()=>math(k?'Z₂':'Z₁',358,y-79,29,c))
    }
    for(let x of [88,176,544,632])mark(x,494,white,6)
    if(i===0)text('Zwei Zweige',360,757,34,white)
    else{
      math(i===1?'Z₁ · Z₂':'2 · 2i',360,693,40,white)
      line(253,734,467,734,d,4)
      math(i===1?'Z₁ + Z₂':'2 + 2i',360,777,40,white)
    }
    return
  }
  if(i<5){
    const top=i===4
    math('4i',184,401,45,top?d:sub)
    math('2 + 2i',184,513,43,top?sub:d)
    math('·',343,456,58,white)
    for(const x of [184,505])line(x-117,454,x+117,454,white,4)
    for(let k=0;k<2;k++)math('2 − 2i',505,401+112*k,42,a)
    const y=top?401:513
    layer(ramp(u,0,.4),()=>box(65,y-47,566,94,15,d+'0a',d+'89',3))
    arrow(360,582,360,646,d,5,16,ramp(u,.2,.6))
    layer(ramp(u,.34,.68),()=>{
      text(top?'Zähler':'Nenner',360,693,26,sub)
      math(top?'8i − 8i² = 8 + 8i':'4 − 4i² = 4 + 4 = 8',360,765,48,d)
    })
    return
  }
  const O=[190,689],X=[469,689],Z=[469,410]
  arrow(...O,589,689,sub,3,14);arrow(...O,190,325,sub,3,14)
  math('Re',606,735,32,sub);math('Im',133,346,32,sub)
  arrow(...O,...X,b,6,15,ramp(u,.02,.44))
  arrow(...X,...Z,a,6,15,ramp(u,.25,.64))
  line(190,410,...Z,a,3,[6,7])
  arrow(...O,...Z,d,7,17,ramp(u,.4,.76))
  layer(ramp(u,.52,.78),()=>{mark(...Z,d,11);math('1 + i',469,347,43,d)})
  math('1',468,728,38,b);math('1',148,409,38,a)
  text('Werte in Ohm',360,801,27,sub)
}
function wuerfelwinkel(p){
  const {i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot}=p
  grid()
  const yaw=i===0?lerp(.23,.48,ramp(u,.05,.95)):i===1?lerp(.48,pi/4,ramp(u,.1,.94)):pi/4
  const pitch=i===0?.34:i===1?.34*(1-ramp(u,.1,.94)):0
  const O=[360,545],size=303
  const P=([x,y,z])=>[360+size*(x*Math.cos(yaw)+y*Math.sin(yaw)),545-size*(z*Math.cos(pitch)+(-x*Math.sin(yaw)+y*Math.cos(yaw))*Math.sin(pitch))]
  const A=[.5,.5,.5],B=[-.5,-.5,.5],neg=v=>v.map(x=>-x)
  const L=P(neg(A)),R=P(A),U=P(B),D=P(neg(B))
  const f=i<2?1:i===2?1-ramp(u,.12,.68):0
  layer(.25+.75*f,()=>{
    for(let k=0;k<8;k++){
      const v=[0,1,2].map(j=>(k>>j&1)-.5)
      for(let j=0;j<3;j++)if(v[j]<0){
        const w=v.slice();w[j]=.5
        line(...P(v),...P(w),sub+'b5',3)
      }
      dot(...P(v),5,white)
    }
  })
  const start=(x,y)=>[lerp(O[0],x,f),lerp(O[1],y,f)]
  line(...L,...R,a+'6e',3,[7,7])
  arrow(...start(...L),...R,a,7,20,i===0?ramp(u,0,.55):1)
  if(i>=1||u>.53){
    line(...U,...D,b+'6e',3,[7,7])
    const reverse=i<4?0:i===4?ramp(u,.15,.57):1
    layer(1-reverse,()=>arrow(...start(...D),...U,b,7,20,i===0?ramp(u,.51,.96):1))
    layer(reverse,()=>arrow(...O,...D,b,7,20))
  }
  mark(...O,white,7)
  if(i>=2){
    const h=Math.atan(1/Math.sqrt(2))
    math('a',602,354,39,a)
    if(i<=3)math('b',119,354,39,b)
    else math('−b',602,730,40,b)
    if(i<=3){
      arc(...O,120,-pi+h,-h,d,6)
      math(i===2?'α':'109,47°',360,366,38,d)
    }else{
      const k=i===4?ramp(u,.36,.78):1
      arc(...O,115,-h,-h+2*h*k,d,6)
      layer(k,()=>math(i===4?'β':'70,53°',562,545,36,d))
    }
    text(i<4?'Gerichtete Pfeile':'Kleinerer Schnittwinkel',360,800,31,white)
  }else text(i?'Zweite Raumdiagonale':'Durch den Mittelpunkt',360,800,30,white)
}
function dreipunkte(p){
  const {i,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot}=p
  const P=(x,y,z)=>[371+139*(2*x-y)/Math.sqrt(5),600+139*((x+2*y)/5-2*z/Math.sqrt(5))]
  const O=P(0,0,0),A=P(1,0,0),B=P(0,2,0),C=P(0,0,2)
  grid()
  for(let [end,tag,dx,dy] of [[P(1.95,0,0),'x',11,-20],[P(0,2.77,0),'y',-17,9],[P(0,0,2.45),'z',-20,-1]]){
    arrow(...O,...end,sub,3,14)
    math(tag,end[0]+dx,end[1]+dy,33,sub)
  }
  pathLine([A,B,C],a+'a5',4,[],true,a+'22')
  mark(...O,sub,5)
  if(i>=1){
    arrow(...A,...B,b,7,17,i===1?ramp(u,.02,.46):1)
    arrow(...A,...C,d,7,17,i===1?ramp(u,.4,.85):1)
    math('u',398,694,37,b);math('v',474,478,37,d)
  }
  if(i>=3){
    const base=P(1/3,2/3,2/3)
    const mult=i===4?lerp(1.24,.62,ramp(u,.05,.8)):i===3?1.24:.62
    const end=P(1/3+mult*2,2/3+mult,2/3+mult)
    arrow(...base,...end,a,8,19,i===3?ramp(u,.1,.7):1)
    mark(...base,a,8)
    math(i===3?'u × v':'n',i===3?end[0]:end[0]+45,end[1]-44,33,a)
  }
  ;[[A,'A',34,-31],[B,'B',-32,-22],[C,'C',-43,0]].forEach(([pt,label,dx,dy],j)=>{
    const c=[white,b,d][j]
    mark(...pt,c,10)
    math(label,pt[0]+dx,pt[1]+dy,36,c)
    if(i===5)layer(ramp(u,.02+.24*j,.25+.24*j),()=>arc(...pt,20,0,tau,a,3))
  })
  if(i===0)math('C = (0, 0, 2)',527,360,34,d)
  if(i===2)text('Kanten in der Ebene',427,796,30,white)
  if(i===4)math('(4, 2, 2) / 2',455,795,39,a)
  if(i===5)math('n · A = n · B = n · C = 2',420,800,33,a)
}
function wurzelh(p){
  const {i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot,plot}=p
  if(i<2||i===5){
    const P=(x,y)=>[101+x*54,723-y*117],f=x=>P(x,Math.sqrt(x)),M=f(4)
    for(let k=0;k<10;k++)line(...P(k,0),...P(k,3.22),sub+'22',2)
    for(let k=0;k<4;k++)line(...P(0,k),...P(9.68,k),sub+'22',2)
    arrow(...P(0,0),...P(10,0),sub,3,12);arrow(...P(0,0),...P(0,3.44),sub,3,12)
    text('x',650,757,26,sub);text('y',76,323,25,sub)
    plot(f,0,9.52,181,a,6,i===0?ramp(u,0,.57):1,true)
    line(...P(4,0),...M,sub,3,[7,7])
    line(...P(0,2),...M,sub,3,[7,7])
    math('4',317,763,34,white);math('2',72,489,34,white)
    mark(...M,b,10)
    if(i!==0){
      const h=i===1?4:lerp(4,0,ramp(u,.06,.86)),m=1/(Math.sqrt(4+h)+2)
      const N=f(4+h)
      line(...P(.26,2-3.74*m),...P(9.46,2+5.46*m),b,4)
      pathLine([M,P(4+h,2),N],d,4)
      mark(...N,d,9)
      if(i===1){
        math('h',423,538,36,d);math('Δy',585,438,33,d)
        line(...N,...P(4+h,0),d+'80',2,[7,7])
        math('4 + h',533,761,34,d)
      }else math('m = '+num(m,3),437,639,41,d)
    }else math('f(x) = √x',315,345,43,a)
    return
  }
  grid()
  if(i===2){
    text('Zu früh eingesetzt',360,338,32,white)
    math('√(4 + 0) − 2',360,447,52,a)
    line(155,508,565,508,sub,4)
    math('0',360,560,52,b)
    layer(ramp(u,.32,.6),()=>{
      box(144,663,432,102,19,ink,d)
      math('0 / 0  ist unbestimmt',360,717,39,d)
    })
    return
  }
  if(i===3){
    math('(A − B) · (A + B)',360,349,55,white)
    arrow(360,399,360,492,d,6,16,ramp(u,.02,.45))
    math('A² − B²',360,545,61,d)
    layer(ramp(u,.26,.68),()=>{
      box(78,637,346,107,17,ink,a)
      box(450,637,185,107,17,ink,b)
      math('A = √(4 + h)',251,694,43,a)
      math('B = 2',543,694,43,b)
    })
    return
  }
  math('4 + h − 4 = h',360,344,50,white)
  const f=ramp(u,.18,.52)
  math('h',360,458,53,a)
  line(145,515,575,515,white,4)
  math('h',211,570,50,a)
  math('(√(4 + h) + 2)',389,570,46,white,310)
  for(const [x,y] of [[360,458],[211,570]])if(f>0)line(x-22,y+27,x-22+44*f,y+27-54*f,d,6)
  layer(ramp(u,.44,.77),()=>{
    text('Für h ≠ 0',360,686,29,d)
    math('1 / (√(4 + h) + 2)',360,757,46,white)
  })
}
module.exports={strahl,impedanz,wuerfelwinkel,dreipunkte,wurzelh}
