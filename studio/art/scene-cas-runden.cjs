const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
const code=(p,s,x,y,n,c,w=550)=>p.text(s,x,y,n,c,'center','mono',500,w)
function logiktest(p){
  const {i,t,u,a,b,d,sub,white,ink,box,arrow,pathLine,text,math,line,mark,dot,arc,layer,grid}=p
  if(i<2){
    grid()
    const warm=i===0?1:1-ramp(u,0,.2)
    const wire=(x,y,X,Y,active)=>{
      line(x,y,X,Y,active?a:sub+'77',5)
      if(active){let n=Math.ceil(Math.hypot(X-x,Y-y)/55);for(let j=0;j<n;j++){
        const f=(j+((t*1.1)%1))/n
        dot(lerp(x,X,f),lerp(y,Y,f),5,white,true)
      }}
    }
    text(i===0?'Lampe an':'Anderer Strompfad',360,332,36,white)
    wire(105,565,105,444,1);wire(105,444,281,444,1)
    wire(281,444,427,444,i===0);wire(529,444,612,444,i===0)
    wire(612,444,612,663,i===0);wire(612,663,105,663,1);wire(105,663,105,588,1)
    line(68,565,142,565,d,6);line(85,588,125,588,d,6)
    wire(281,444,281,515,i===1)
    const alpha=i===0?0:ramp(u,0,.26)
    const sx=281-66*(1-alpha),sy=515+Math.sqrt(70*70-66*66*(1-alpha)**2)
    line(281,515,sx,sy,i===1?a:sub,6)
    wire(281,585,281,663,i===1);dot(281,585,7,sub);dot(281,515,7,sub)
    dot(281,444,7,a);dot(281,663,7,a)
    if(i===1){
      // A load on the second branch, with a separate switch for the lamp.
      box(257,598,48,53,6,ink,a,4)
      line(321,444,404,444,ink,12)
      dot(326,444,7,sub);dot(400,444,7,sub)
      line(326,444,386,401,sub,5)
    }
    dot(478,444,50,ink)
    layer(warm,()=>{dot(478,444,46,d+'44',true);for(let j=0;j<8;j++){const h=j*pi/4;line(478+55*Math.cos(h),444+55*Math.sin(h),478+68*Math.cos(h),444+68*Math.sin(h),d,4)}})
    arc(478,444,46,0,tau,warm>.5?d:sub,5)
    for(let k of [-1,1])line(447,444-31*k,509,444+31*k,warm>.5?d:sub,5)
    ;[[188,'p',i===0?1:0],[505,'q',1]].forEach(([x,id,v])=>{
      const c=v?a:d
      box(x-125,720,250,79,18,ink,c);code(p,id+' = '+(v?'True':'False'),x,761,33,c)
    })
    return
  }
  const last=i===5
  const head=['p','q','p ⇒ q',last?'¬q ⇒ ¬p':'q ⇒ p']
  const col=[140,240,376,555]
  text(last?'Kontraposition':'Umkehrung',360,330,35,white)
  head.forEach((s,j)=>math(s,col[j],414,33,j===2?a:j===3?b:sub))
  line(79,448,640,448,sub+'66',2)
  for(let k=0;k<4;k++){
    const x=k>1,y=k%2===1,ok=!x||y,other=last?ok:!y||x
    const f=i===3?ramp(u,.11+.17*k,.31+.17*k):1,cy=489+65*k
    if(i===2&&k===1||i>=4&&(other!==ok||last)){
      const c=last?a:d
      layer(last?ramp(u,.15+.12*k,.4+.12*k):1,()=>box(79,cy-28,560,56,12,c+'17',c+'77'))
    }
    ;[x,y,ok,other].forEach((value,j)=>{
      const c=j<2?sub:(other===ok?a:d)
      layer(f,()=>code(p,value?'W':'F',col[j],cy,35,c))
    })
  }
  if(i===3)code(p,'TautologyQ[Equivalent[a, b]]',360,778,34,white)
  else text(last?'Alle Zeilen stimmen überein':'Unterschied bei p falsch, q wahr',360,774,28,last?a:d)
}
function gradmass(p){
  const {i,t,u,a,b,d,sub,white,ink,box,arrow,pathLine,text,math,line,mark,dot,arc,layer,grid}=p
  const O=[257,631],r=288
  const Q=(v,r0=r)=>[O[0]+r0*Math.cos(v),O[1]-r0*Math.sin(v)]
  const f=i===0?ramp(u,.08,.56):1
  grid()
  if(i===3||i===4){
    const C=[360,645],q=(v,r0=236)=>[360+Math.cos(v)*r0,645-Math.sin(v)*r0]
    arc(...C,236,-pi,0,sub+'50',5)
    const progress=i===3?ramp(u,.03,.75):1
    for(let j=0;j<=180*progress;j++){
      const n=j*pi/180
      line(...q(n,j%15===0?202:225),...q(n,240),j<=45&&i===4?a:sub,j%15===0?4:1.6)
    }
    const h=i===3?pi*progress:pi/4*ramp(u,.03,.58)
    arc(...C,170,-h,0,a,7)
    arrow(...C,...q(h,197),a,6,17)
    line(...q(0),...q(pi),sub,3)
    mark(...C,white)
    math(i===3?'π = 180°':'π / 4 = 45°',360,331,46,white)
    text(i===3?'180 gleiche Schritte':'Ein Viertel von 180',360,759,31,a)
    return
  }
  arc(...O,r,-pi/2,0,sub+'70',3)
  line(...O,...Q(pi/2),sub+'70',3,[7,6])
  pathLine([O,Q(0,122),...Array.from({length:31},(_,j)=>Q(j*pi/120*f,122))],a,0,[],true,a+'1d')
  arc(...O,122,-pi/4*f,0,a,5)
  arrow(...O,...Q(0,i===5?r:r/Math.sqrt(2)),b,7,20)
  arrow(...O,...Q(pi/4,r),a,7,20,f)
  mark(...O,white,7)
  const tip=Q(pi/4)
  text('a',i===5?586:506,637,34,b)
  text('b',495,389,37,a)
  if(i===0||i===5){
    layer(f,()=>{
      line(...tip,tip[0],O[1],d,5,[9,8])
      if(i===5)line(...O,tip[0],O[1],d,5)
      mark(...tip,d)
      math(i===0?'1':'√2 / 2',i===0?498:550,534,35,d)
      math(i===0?'1':'√2 / 2',358,679,35,d)
    })
  }
  math(i<2?'?':i===2?'π/4':'45°',...Q(pi/8,76),33,a)
  if(i===1)code(p,'VectorAngle[{1,0}, {1,1}]',360,768,37,a)
  else text(['Je ein Schritt nach rechts und oben','','Winkel im Bogenmaß','','','Höhe auf dem Einheitskreis'][i],360,765,32,white)
}
function annehmen(p){
  const {i,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,axis,plot}=p
  const P=x=>[360+63*x,549]
  const x=i<2?-3:i===2?lerp(-4,4,ramp(u,.04,.94)):i===3?-2:i===4?lerp(-4,-1,ramp(u,.05,.79)):lerp(0,4,ramp(u,.12,.87))
  const c=x<0?a:b
  if(i>=3)box(i===5?360:68,466,292,160,20,c+'13')
  arrow(...P(-4.75),...P(4.8),sub,4,14)
  for(let j=-4;j<=4;j++){
    const X=P(j)[0]
    line(X,536,X,562,j===0?white:sub,3)
    math(num(j,0),X,597,29,sub)
  }
  if(i===0){
    text('Welche Zahl liefert die Wurzel?',360,350,34,white)
    math('−3',171,441,52,a);math('+3',549,441,52,b)
    for(let k of [-3,3]){mark(...P(k),k<0?a:b,11);arrow(P(k)[0],475,P(k)[0],522,k<0?a:b,4,12,ramp(u,.04,.53))}
    math('(−3)² = (+3)²',360,731,54,white)
  }else if(i===1){
    const f=ramp(u,.28,.8)
    math('(−3)² = 9',360,351,53,white)
    const point=[lerp(171,549,f),549-117*Math.sin(pi*f)]
    plot(k=>[lerp(171,549,k),549-117*Math.sin(pi*k)],0,f,72,d,4)
    mark(...point,d,11);math('√9 = 3',360,745,54,d)
  }else{
    text(i===2?'Abstand zu null':i===5?'Nichtnegative Eingabe':'Negative Eingabe',360,335,33,white)
    math('x = '+num(x,1),360,411,43,c)
    const X=P(x)[0],R=P(Math.abs(x))[0]
    line(360,549,X,549,c,9);mark(X,549,c,10)
    line(360,665,R,665,d,9);mark(R,665,d,10)
    line(360,557,360,664,sub,2,[6,6])
    if(x<0)pathLine([[X,558],[X,632],[R,632],[R,653]],d+'80',3,[6,7])
    else line(X,558,R,653,d,3,[6,7])
    math('∣x∣ = '+num(Math.abs(x),1),360,766,49,d)
  }
}
function wertemenge(p){
  const {i,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,axis,plot}=p
  if(i===2||i===4){
    const special=i===2
    const steps=['y (x + 1) = x',special?'1 · (x + 1) = x':'yx + y = x',special?'x + 1 = x':'y = (1 − y) x',special?'1 = 0':'x = y / (1 − y)']
    for(let j=0;j<4;j++){
      const c=j===3?special?d:a:sub
      const f=ramp(u,.02+.19*j,.22+.19*j)
      layer(f,()=>{
        if(j>0)arrow(360,305+121*j-31,360,305+121*j,c,3,12)
        box(134,314+j*121,452,80,16,ink,c+'66')
        math(steps[j],360,354+j*121,45,j===3?c:white)
      })
    }
    text(special?'Widerspruch':'Für y ≠ 1',360,809,32,special?d:a)
    return
  }
  const P=axis(368,575,61,51,4.52,4.54),g=x=>P(x,x/(1+x))
  plot(g,-4.5,-1-1/3.5,160,a,6)
  plot(g,-1+1/5.5,4.48,160,a,6)
  line(...P(-1,-4.44),...P(-1,4.44),b,3,[7,7])
  const h=i===1?lerp(-1.5,3.8,ramp(u,.05,.95)):i===5?lerp(3,1,ramp(u,.1,.79)):1
  line(...P(-4.4,h),...P(4.44,h),d,4,[10,7])
  if(h!==1&&Math.abs(h/(1-h))<4.4)mark(...P(h/(1-h),h),d,11)
  const v=i===0?'x ≠ −1':i===1?'Höhe '+num(h,2):i===5?'y < 1  oder  y > 1':'y = 1'
  math(v,383,294,39,i===0?b:d)
  if(i===0||i===3||(i===5&&u>.79)){
    const color=i===0?b:d
    const dx=i===0?244:553
    box(dx-60,638,120,68,16,ink,color)
    math(i===0?'−1':'1',dx,674,36,color)
    arrow(dx,638,...(i===0?P(-1,-.28):P(3.04,.8)),color,3,12,ramp(u,.1,.54))
  }
}
function messfolge(p){
  const {i,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,axis,plot}=p
  const P=(x,y)=>[118+94*x,654-22*y]
  const points=[P(0,0),P(2,6),P(5,12)]
  for(let k=0;k<=5;k++){
    line(...P(k,0),...P(k,13),sub+'38',2)
    math(String(k),P(k,0)[0],687,30,k===0||k===2||k===5?white:sub)
  }
  for(let y of [0,6,12]){
    line(...P(0,y),...P(5.3,y),sub+'38',2)
    math(String(y),80,P(0,y)[1],31,white)
  }
  arrow(...P(0,0),...P(5.6,0),sub,3,14)
  arrow(...P(0,0),...P(0,13.7),sub,3,14)
  text('m',84,351,26,sub);text('s',638,685,24,sub)
  if(i===0){
    points.forEach(([x],j)=>{mark(x,654,[a,b,d][j],10)})
    ;[[0,2,a],[2,5,b]].forEach(([l,r,c],j)=>{
      const f=ramp(u,.08+.25*j,.4+.25*j)
      const x0=P(l,0)[0],x1=P(r,0)[0]
      arrow(x0,547,x1,547,c,5,16,f)
      math((r-l)+' s',(x0+x1)/2,488,45,c)
    })
    text('Messzeitpunkte',360,781,31,white);return
  }
  for(let j=0;j<2;j++){
    const [x0,y0]=points[j],[x1,y1]=points[j+1],c=j===0?a:b
    const f=i===1?ramp(u,.02+.42*j,.44+.42*j):1
    pathLine([[x0,y0],[x1,y0],[x1,y1]],c+'99',3,[7,6],true,c+'10')
    line(x0,y0,lerp(x0,x1,f),lerp(y0,y1,f),c,6)
    if(i===2||i===4){
      arrow(x1,y0,x1,y1,c,5,15,ramp(u,.02+.26*j,.38+.26*j))
      math('6 m',x1+39,(y0+y1)/2,28,c)
    }
    if(i===3||i===4){
      arrow(x0,y0,x1,y0,c,5,15,ramp(u,.02+.26*j,.38+.26*j))
      math((j+2)+' s',(x0+x1)/2,y0-24,28,c)
    }
    if(i===5)line(...points[0],...P(5*ramp(u,.05,.65),12*ramp(u,.05,.65)),d,4,[9,8])
  }
  for(const [j,point] of points.entries())mark(...point,[a,b,b][j],9)
  text(['','Weg in Metern','Wegzuwachs','Dauer','Mittleres Tempo','Gesamte Fahrt'][i],386,307,31,white)
  if(i===5)math('12 m / 5 s = 2,4 m/s',360,769,43,d)
  else{
    const vals=[[],['0 → 6','6 → 12'],['6 − 0','12 − 6'],['2 − 0','5 − 2'],['3 m/s','2 m/s']][i]
    vals.forEach((v,j)=>{const x=j===0?213:451,c=j===0?a:b;box(x-99,729,198,83,14,ink,c);math(v,x,770,37,c)})
  }
}
module.exports={logiktest,gradmass,annehmen,wertemenge,messfolge}
