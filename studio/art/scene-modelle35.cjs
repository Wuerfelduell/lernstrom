const {pi,tau,lerp,ease,ramp,sat,num}=require('./paint.cjs')

function wegzeit({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot}){
  const P=(x,y)=>[118+62*x,496-39*y],V=(x,y)=>[118+62*x,724-34*y]
  const X=t=>t<=2?t*t:t<=4?4:t<=6?8-t:1+(t-8)**2/4
  const seg=(j,t)=>[2*t,0,-1,(t-8)/2][j]
  const f=ramp(u,.04,.74),clock=i===0?8*f:i<=4?2*(i-1)+2*f:i===5?2:4
  for(const [F,top,bottom,label,col] of [[P,4.52,0,'x',a],[V,4.64,-1.7,'v',b]]){
    const Y=F(0,0)[1]
    arrow(103,Y,653,Y,sub,2.4,12)
    arrow(...F(0,bottom),...F(0,top),sub,2.4,12)
    math(label,83,F(0,top)[1],31,col)
    math('t',650,Y+30,26,white)
    for(const k of [2,4,6,8]){
      line(...F(k,bottom),...F(k,top),sub+'48',2,[5,6])
      math(k,F(k,0)[0],F(0,bottom)[1]+25,24,sub)
    }
    for(const k of F===P?[4]:[4,-1])math(num(k),84,F(0,k)[1],24,sub)
  }
  plot(t=>P(t,X(t)),0,8,152,sub+'7a',4)
  plot(t=>P(t,X(t)),0,i?8:clock,152,a,5,1,true)
  const open=(T,v,r=7)=>{const [x,y]=V(T,v);dot(x,y,r+2,ink);arc(x,y,r,0,tau,b,3)}
  if(i){
    for(let j=0;j<4;j++){
      if(j>=i)continue
      let x0=2*j,x1=x0+2*(j+1===i?f:1)
      plot(k=>V(k,seg(j,k)),x0,x1,40,b,6)
      if(j===1||j===2)open(x0,seg(j,x0))
      if(j<=1&&x1===x0+2)open(x1,seg(j,x1))
    }
    if(i<=4){
      const v=seg(i-1,clock),x=X(clock)
      let w=Math.min(.57,clock,8-clock)
      clip(103,300,538,229,()=>line(...P(clock-w,x-w*v),...P(clock+w,x+w*v),d,4))
      if(f>0&&f<1)mark(...V(clock,v),d,7)
      if(i===4)mark(...V(6,-1),b,5)
    }else{
      const k=i===5?2:4
      for(const v of i===5?[4,0]:[0,-1]){
        open(k,v,9)
        arc(...V(k,v),13+10*f,0,tau,d,3)
      }
    }
  }else text('Welche Steigung hat der Graph?',365,644,26,b)
  line(P(clock,0)[0],307,P(clock,0)[0],783,d+'be',2,[8,7])
  mark(...P(clock,X(clock)),d,8)
  math('t = '+num(clock,1),509,297,29,d)
}
function ast({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
  grid()
  let h=ramp(u,.03,.69)
  const q=i===0?2:i===1?2:i===2?lerp(2,5.2,h):i===3?lerp(5.2,3.8,h):i===4?3.8:i===5?lerp(3.8,1,h):lerp(1,3,h)
  const P=(x,y)=>[360+55*x,724-55*y],T=P(0,6-q),A=P(-4,6),B=P(4,6),S=P(0,0)
  const cost=s=>6*(6-s)+10*Math.hypot(4,s)
  if(i>=5){
    const F=(x,y)=>[128+x*78,757-(y-66)*29]
    arrow(...F(0,66),...F(6.6,66),sub,2,12);arrow(...F(0,66),...F(0,77),sub,2,12)
    math('q',640,786,27,sub);math('K',92,432,27,sub)
    for(let j of [0,3,6])math(j,F(j,66)[0],791,26,sub)
    for(let j of [68,76]){line(...F(0,j),...F(6,j),sub+'60',2,[6,6]);math(j,86,F(0,j)[1],27,sub)}
    plot(s=>F(s,cost(s)),0,6,140,a,6,1,true)
    let k=cost(q),slope=-6+10*q/Math.hypot(4,q)
    line(...F(q,66),...F(q,k),b,3,[6,6])
    line(...F(q-1,k-slope),...F(q+1,k+slope),d,5)
    mark(...F(q,k),d,9)
    math('q = '+num(q,2)+'     K = '+num(k,2),360,324,37,d)
    return
  }
  if(i===0){
    line(140,337,580,337,sub,2);for(let x of [140,580])line(x,324,x,351,sub,3)
    math('8',360,308,31,white)
    line(625,394,625,724,sub,2);for(let y of [394,724])line(611,y,639,y,sub,3)
    math('6',651,554,32,white)
  }
  if(i>=2){
    pathLine([P(0,6),B,T],b+'58',2,[],true,b+'12')
    line(...P(0,6),...T,sub,3,[7,6])
    line(...A,...B,sub,2,[7,6])
    line(360,414,380,414,sub,2);line(380,414,380,394,sub,2)
    math('4',465,356,32,b)
    math('q',328,394+27*q,33,white)
    math('6 − q',282,(S[1]+T[1])/2,30,a)
  }
  line(...S,...T,a,11)
  for(const dest of [A,B])line(...T,...dest,b,8)
  for(const [p,n] of [[A,'A'],[B,'B']]){mark(...p,b,10);text(n,p[0]-29,p[1]-26,25,b)}
  mark(...S,a,10);mark(...T,d,10)
  if(i===1){
    for(const [x,y,txt,col] of [[224,496,'5',b],[495,496,'5',b],[422,615,'6',a]]){box(x-32,y-29,64,58,18,ink,col);math(txt,x,y,34,col)}
    text('Preis pro Einheit',360,308,30,white)
  }else if(i>1){
    math(i===2?'q = '+num(q,2):i===3?'Länge ≈ '+num(Math.hypot(4,q),2):'2 · 5 = 10',360,792,35,i===2?d:b)
  }else text('Start',360,787,29,a)
}
function spiegelweg({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
  grid()
  const P=(x,y)=>[122+39*x,584-39*y],h=ramp(u,.05,.70)
  let x=i===0?2:i===1?lerp(2,8,h):i===2?8:i===3?lerp(8,4,h):4
  const A=P(0,3),B=P(12,6),C=P(0,-3),S=P(x,0)
  arrow(68,584,655,584,sub,3,13);math('x',648,616,28,sub)
  line(...P(0,-3.4),...P(0,3.5),sub,2,[6,6]);line(...P(12,0),...B,sub,2,[6,6])
  math('3',84,523,29,white);math('6',622,458,29,white)
  if(i>=2){
    const F=P(0,lerp(3,-3,i===2?h:1))
    if(i>=3){
      line(...C,...B,d+'84',3,[7,7])
      if(i===4||i===6){
        pathLine([C,P(12,-3),B],b+'99',3,[8,7],true,b+'11')
        pathLine([C,P(0,0),S],a+'99',3,[],true,a+'21')
        math('12',354,743,33,b);line(652,350,652,701,b,2);for(let n of [350,701])line(642,n,662,n,b,2);box(630,499,44,53,11,ink);math('9',652,526,29,b)
      }
    }
    line(...F,...S,d,5)
    mark(...F,d,9)
    if(i!==2||h>.85)math('A′',93,729,31,d)
  }
  line(...A,...S,a,5);line(...S,...B,b,5)
  for(const [p,label,col] of [[A,'A',a],[B,'B',b]]){mark(...p,col,9);math(label,p[0]-31,p[1]-18,32,col)}
  mark(...S,white,8)
  math('S',S[0]+22,624,32,white)
  if(i===2)math('∣AS∣ = ∣A′S∣',360,308,38,d)
  else if(i===4)math('3 / 9 = 1 / 3',360,308,38,d)
  else math(i===6?'L = 5 + 10 = 15':'x = '+num(x,2)+'    L = '+num(Math.hypot(x,3)+Math.hypot(12-x,6),2),340,301,35,white)
}
function kanal({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
  grid()
  let h=ramp(u,.03,.69),opt=Math.asin((Math.sqrt(3)-1)/2)
  const area=w=>(2+Math.sin(w))*Math.cos(w)
  if(i>=4){
    const P=(x,y)=>[132+x*312,732-y*149],V=x=>Math.cos(2*x)-2*Math.sin(x)
    const v=i===4?pi/2*h:i===5?lerp(pi/2,.72,h):i===6?lerp(.72,opt,h):[0,pi/2,opt][Math.min(2,Math.floor(h*3))]
    const m=area(v),y=P(v,m)
    arrow(105,732,661,732,sub,2,12);arrow(132,755,132,337,sub,2,12)
    math('A',93,344,31,white);math('α',653,778,30,white)
    for(let n of [0,1,2]){
      math(n,95,P(0,n)[1],28,sub)
      if(n)line(...P(0,n),...P(pi/2,n),sub+'60',2,[6,6])
    }
    for(let k=0;k<4;k++)math(k*30+'°',P(k*pi/6,0)[0],775,27,sub)
    plot(s=>P(s,area(s)),0,pi/2,125,a,6,1,true)
    line(...P(v,0),...y,b,3,[6,6])
    if(i<7)clip(75,334,585,455,()=>line(...P(v-.27,m-.27*V(v)),...P(v+.27,m+.27*V(v)),d,4))
    if(i===7)for(let w of [0,pi/2,opt])mark(...P(w,area(w)),b,6)
    mark(...y,d,9)
    math('α = '+num(v*180/pi,2)+'°     A = '+num(m,3),361,305,36,d)
    return
  }
  let v=i===0?lerp(0,.71,h):i===1?lerp(.71,.55,h):.55
  const side=194,w=Math.cos(v)*side,y=700-Math.sin(v)*side,Y=y-side,L=360-w,R=360+w
  const rect=[[L,Y],[R,Y],[R,y],[L,y]],tri=[[L,y],[R,y],[360,700]]
  pathLine(rect,a+'99',2,[],true,a+(i===2?'19':'33'))
  pathLine(tri,b+'88',2,[],true,b+'3d')
  pathLine([[L,Y],[L,y],[360,700],[R,y],[R,Y]],white,8)
  line(104,700,616,700,sub,2,[7,7])
  line(360,y,360,700,d,3,[6,5])
  arc(360,700,105,-v,0,d,4)
  math('α',497,673,30,d)
  math('1',L-35,(Y+y)/2,32,white)
  math('1',R+35,(Y+y)/2,32,white)
  if(i>=1){
    line(L,Y-54,R,Y-54,a,3)
    for(let X of [L,R])line(X,Y-66,X,Y-42,a,3)
    math('2 cos α',360,Y-91,36,a)
    if(i>=2){math('sin α',255,656,30,b);line(295,643,357,643,b,2)}
  }
  if(i===3)math('Rechteck',360,(Y+y)/2,32,a)
  math(i===3?'A = Rechteck + Dreieck':'α = '+num(v*180/pi,1)+'°',360,790,34,white)
}
function randwelle({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
  grid()
  let h=ramp(u,.03,.60),g=x=>1+(x*x-x**4)/12
  const wide=i<3
  const P=wide?(x,y)=>[360+124*x,692-y*289]:(x,y)=>[119+488*x,678-(y-1)*12700]
  const x=wide?-2+4*h:i===3?h:.5
  if(wide){
    arrow(71,692,654,692,sub,2,12);arrow(360,725,360,331,sub,2,12)
    math('x',649,723,28,white)
    line(77,403,650,403,b+'aa',3,[7,7])
    math('1',87,375,30,b)
    if(i>=1)plot(v=>P(v,g(v)),-2,2,195,a,6,i===1?h:1,true)
    for(let n=-2;n<=2;n++){
      math(num(n),P(n,0)[0],743,29,sub)
      let k=i===0?sat(5*h-(n+2)):1
      layer(k,()=>mark(...P(n,g(n)),d,9))
    }
    if(i>0)mark(...P(x,g(x)),a,7)
    if(i===2)box(345,378,157,48,13,null,d,3)
    math(i===0?'5 Punkte':i===1?'Grad ≤ 4':'p(−x) = p(x)',360,793,32,white)
    return
  }
  text('Vergrößerter Ausschnitt',360,301,30,b)
  for(const z of [1,1.01,1.02]){
    const y=P(0,z)[1]
    line(119,y,607,y,sub+'76',2,[6,7])
    math(num(z,2),72,y,26,sub)
  }
  line(...P(0,1),...P(0,1.024),sub,2)
  plot(v=>P(v,g(v)),0,1,120,i===6?a+'82':a,6,1,i!==6)
  if(i===6)line(...P(0,1),...P(h,1),d,6)
  for(let n of [0,.5,1]){
    math(num(n),P(n,1)[0],721,29,white)
    if(n!==.5)mark(...P(n,1),b,8)
  }
  let y=i===6?1:g(x)
  if(i!==6)line(...P(x,1),...P(x,y),d,4,[6,6])
  mark(...P(x,y),d,9)
  math(i===6?'Gerade    y = 1':'p('+num(x,3)+') ≈ '+num(g(Number(x.toFixed(3))),5),360,787,34,d)
}
module.exports={wegzeit,ast,spiegelweg,kanal,randwelle}
