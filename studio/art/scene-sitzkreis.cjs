const {pi,tau,lerp,ease,ramp,num}=require('./paint.cjs')
const mono=(p,s,x,y,n,c,w=550)=>p.text(s,x,y,n,c,'center','mono',500,w)
function rundtisch(p){
  const {i,t,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot,at}=p
  const C=[360,540],v=(k,r=205)=>[C[0]+r*Math.sin(k*tau/5),C[1]-r*Math.cos(k*tau/5)]
  const cols=['#ffdb68',a,b,'#ff8f9b','#87d5ff']
  const rot=i===2?ramp(u,.08,.51)+ramp(u,.58,.92):i===3?Math.floor(Math.min(4,u*5)):0
  dot(...C,147,'#0d1d2c')
  arc(...C,147,0,tau,a+'6f',4)
  arc(...C,127,0,tau,sub+'47',2,false,[4,6])
  for(let k=0;k<5;k++){
    const [x,y]=v(k)
    arc(x,y,47,0,tau,white+'27',2,false,[5,6])
    if(i===1){
      const xy=v(k,104)
      text(String(k+1),...xy,27,sub)
    }
    const index=k+rot
    const pt=i===5&&k!==0?(()=>{const f=ramp(u,.16,.71),X=v(5-k);return [lerp(x,X[0],f),lerp(y,X[1],f)+(k>2?-56:56)*Math.sin(pi*f)]})():v(index)
    const radius=i===0?36*(.65+.35*ramp(u,.03*k,.18+.07*k)):36
    dot(...pt,radius+4,ink);dot(...pt,radius,cols[k],true)
    text('ABCDE'[k],...pt,31,ink,'center','display',700)
  }
  if(i>=4){
    arc(...v(0),47,0,tau,cols[0],4)
    if(i===4){
      text('A bleibt',360,518,33,cols[0]);text('fest',360,561,33,cols[0])
      arrow(360,431,360,394,cols[0],5,14)
    }else layer(1-ramp(u,.12,.19)+ramp(u,.66,.85),()=>{
      text('Reihenfolge',360,515,26,sub)
      mono(p,u<.45?'ABCDE':'AEDCB',360,556,38,a)
    })
  }
  if(i===0)math('?',360,540,87,white)
  if(i===1)math('120',360,541,43,white)
  if(i===2){
    arc(...C,82,-pi/2,.88*pi,a,5)
    arrow(298,597,275,565,a,4,13)
    text('Drehen',360,540,26,white)
  }
  if(i===3){math('÷ 5',360,512,45,sub);math('24',360,570,46,a)}
  text(['Fünf verschiedene Personen','Mit Platznummern','Die Nachbarn bleiben','Fünf Ansichten derselben Ordnung','Vier Plätze bleiben frei','Spiegelbilder zählen getrennt'][i],360,809,29,white)
}
function teile(p){
  const {i,t,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot}=p
  const cols=[238,385,532],rows=[451,574],nums=[[2,5,8],[4,7,9]],target=i===5?2:1
  const head=['Zwei Werte gesucht','Zeile 2','Zeile 2 · Spalte 1','Alle Zeilen · Spalte 2','Von oben nach unten','Von rechts zählen'][i]
  text(head,360,306,32,white)
  for(let col=0;col<3;col++)mono(p,i===5?String(col-3):String(col+1),cols[col],373,30,target===col&&i!==1&&i!==2?d:sub)
  for(let row=0;row<2;row++){
    mono(p,String(row+1),98,rows[row],30,i===1||i===2?row===1?a:sub:b)
    for(let col=0;col<3;col++){
      const n=nums[row][col],x=cols[col],y=rows[row],hilite=i===1?row===1:i===2?row===1&&col===0:col===target
      const progress=ramp(u,.02+.11*(i===1?col:row),.22+.16*(i===1?col:row))
      const c=i===2?d:row?a:b
      box(x-66,y-49,132,98,16,hilite?c+'1a':ink,hilite?c:sub+'4a',2)
      if(hilite)layer(progress,()=>box(x-66,y-49,132,98,16,c+'30'))
      mono(p,n,x,y,49,hilite?c:white)
    }
  }
  for(const [x,off] of [[152,15],[617,-15]])pathLine([[x+off,388],[x,388],[x,636],[x+off,636]],white,3)
  if(i===0){
    text('Welche Indizes passen?',360,761,33,sub)
  }else{
    arrow(385,642,385,699,d,4,15,ramp(u,.16,.55))
    const result=['','{4, 7, 9}','4','{5, 7}','{5, 7}','{8, 9}'][i]
    layer(ramp(u,.36,.77),()=>{
      box(185,708,400,91,16,ink,d+'73')
      mono(p,result,385,753,41,white)
    })
  }
}
function scheinloesung(p){
  const {i,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot,plot}=p
  if(i<2){
    const P=(x,y)=>[294+100*x,680-102*y],fn=x=>P(x,Math.sqrt(x+2))
    for(let k=-2;k<=3;k++)line(...P(k,-.76),...P(k,3.35),sub+'30',2)
    for(let j=0;j<=3;j++)line(...P(-2.2,j),...P(3.35,j),sub+'30',2)
    if(i===1)box(294,337,332,414,10,a+'0c')
    arrow(...P(-2.3,0),...P(3.5,0),sub,3,14);arrow(...P(0,-.8),...P(0,3.54),sub,3,14)
    plot(fn,-2,3.19,180,a,6,i===0?ramp(u,.01,.58):1)
    line(...P(-.72,-.72),...P(3.2,3.2),b,5)
    math('√(x + 2)',176,484,35,a);math('x',591,332,39,b)
    if(i===1){
      mark(...P(2,2),d,10)
      line(...P(2,0),...P(2,2),d,3,[7,7])
      math('2',494,715,33,d)
    }
    text(i===0?'Links und rechts gleich?':'Nur x ≥ 0 kommt infrage',360,806,29,white)
    return
  }
  if(i===2){
    grid()
    math('√(x + 2) = x',360,369,57,white)
    ;[[240,a],[488,b]].forEach(([x,c],j)=>{
      arrow(x,425,x,558,c,6,17,ramp(u,.02,.57))
      math('²',x+34,481,54,c)
      layer(ramp(u,.24,.64),()=>math(j?'x²':'x + 2',x,628,57,c))
    })
    math('=',370,627,49,white)
    layer(ramp(u,.5,.79),()=>math('x² − x − 2 = 0',360,761,46,d))
    return
  }
  text('Probe in der Ausgangsgleichung',360,330,31,white)
  const bad='#ff9f91'
  for(let k=0;k<2;k++){
    const x=k?509:211,filled=i>=4+k,c=filled?k?a:bad:b
    box(x-132,397,264,354,18,ink,c+'89',3)
    math(k?'x = 2':'x = −1',x,460,43,c)
    line(x-104,510,x+104,510,sub+'40',2)
    if(!filled){math('?',x,600,62,sub);text('Kandidat',x,695,27,sub);continue}
    const f=i===4+k?ramp(u,.05,.59):1
    layer(f,()=>{
      math(k?'√4 = 2':'√1 ≠ −1',x,591,42,c)
      text(k?'Lösung':'Verwerfen',x,690,30,c)
    })
  }
}
function entwicklung(p){
  const {i,u,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot,plot}=p
  if(i<4){
    const P=(x,y)=>[349+384*(x-1),558-246*y]
    for(let k=4;k<=17;k++)line(...P(k/10,-.83),...P(k/10,.76),sub+'24',2)
    for(let j=-4;j<=3;j++)line(...P(.33,j/5),...P(1.74,j/5),sub+'24',2)
    arrow(...P(.3,0),...P(1.77,0),sub,3,14)
    line(...P(1,-.82),...P(1,.79),sub,3,[6,8])
    math('1',349,599,33,white)
    math('x',637,594,31,sub)
    math('ln(x)',163,421,37,a)
    plot(x=>P(x,Math.log(x)),.444,1.73,161,a,6,i===0?ramp(u,.02,.57):1)
    if(i>0)plot(x=>P(x,x-1),.333,1.73,61,b,5,i===1?ramp(u,.06,.65):1)
    if(i>=2)plot(x=>P(x,x-1-.5*(x-1)**2),.4,1.73,101,d,4,i===2?ramp(u,.04,.74):1)
    mark(...P(1,0),white,9)
    text(['Entwicklung um eins','Tangente','Quadratische Näherung','Wert, Steigung und Krümmung'][i],360,328,30,[white,b,d,d][i])
    if(i===0)layer(ramp(u,.51,.84),()=>{
      mark(...P(1.1,Math.log(1.1)),a,9)
      arrow(478,467,...P(1.13,.14),a,4,12)
      math('1,1',514,437,39,a)
    })
    if(i>1){
      line(321,790,368,790,b,5)
      text('linear',445,790,27,b)
      line(81,790,132,790,d,5)
      text('T₂',178,792,31,d)
    }
    return
  }
  if(i===4){
    text('Abstand zur Entwicklungsstelle',360,339,31,white)
    const X=x=>[189+343*x,539]
    for(let j=-2;j<=6;j++){
      const x=j/5
      const [px,y]=X(x)
      line(px,y-12,px,y+12,sub,3)
      if(!j||j===5)math(j?'1,1':'1',px,598,45,j?a:b)
    }
    arrow(58,539,648,539,sub,4,14)
    arrow(189,460,532,460,d,6,18,ramp(u,.03,.65))
    math('h = 0,1',360,411,39,d)
    for(const x of [189,532])line(x,469,x,529,sub,3,[6,7])
    layer(ramp(u,.35,.68),()=>math('h² = 0,1 · 0,1 = 0,01',360,729,46,a))
    return
  }
  text('Vergleich am Zielpunkt',360,319,31,white)
  const X=value=>[100+(value-.0935)*82000]
  const vals=[.1,.095,.09531018]
  for(let k=0;k<3;k++){
    const c=[b,d,a][k],y=409+146*k,stop=X(vals[k])[0]
    const f=ramp(u,.02+.2*k,.34+.21*k)
    text(['Tangente','Quadratisch','ln(1,1)'][k],92,y,28,c,'left')
    math(['0,1','0,095','≈ 0,09531'][k],536,y,37,c)
    line(100,y+54,638,y+54,sub+'4f',4)
    line(100,y+54,lerp(100,stop,f),y+54,c,6)
    mark(lerp(100,stop,f),y+54,c,8)
  }
  text('Ausschnitt ab 0,0935',360,806,24,sub)
}
function zeiger(p){
  const {i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,line,box,pathLine,layer,grid,arc,dot,plot}=p
  const root=Math.sqrt(3)
  if(i===0||i===5){
    const P=(t,v)=>[88+540*t/tau,530-88*v]
    for(let k=0;k<=4;k++)line(...P(k*pi/2,-2.27),...P(k*pi/2,2.27),sub+'50',2)
    for(let j=-2;j<=2;j++)line(...P(0,j),...P(tau,j),sub+'30',2)
    arrow(...P(0,0),...P(tau+.21,0),sub,3,13)
    for(let k of [-2,2])math(num(k),60,530-88*k,30,sub)
    plot(t=>P(t,Math.sin(t)),0,tau,150,a,5)
    plot(t=>P(t,-root*Math.cos(t)),0,tau,150,b,5)
    const h=t=>P(t,2*Math.sin(t-pi/3)),f=i===0?ramp(u,.32,.94):ramp(u,.02,.58)
    plot(h,0,tau,170,d,6,f,true)
    mark(...h(f*tau),d,9)
    if(i===5){mark(...h(0),d);math('−√3',167,728,34,d)}
    math('sin(t)',149,795,33,a)
    math('−√3 cos(t)',346,795,33,b)
    math('Summe',553,795,33,d)
    return
  }
  if(i===1||i===2){
    math('A sin(t + φ)',360,337,49,d)
    const left=i===1?'A cos φ · sin(t)':'A cos φ = 1'
    const right=i===1?'A sin φ · cos(t)':'A sin φ = −√3'
    ;[[left,a],[right,b]].forEach(([s,c],k)=>{
      const y=512+k*201
      box(117,y-60,486,120,18,ink,c+'70')
      const f=ramp(u,.04+k*.32,.4+k*.36)
      arrow(360,y-119,360,y-78,c,4,13,f)
      layer(f,()=>math(s,360,y,47,c))
    })
    if(i===1){math('+',89,614,41,d)}
    return
  }
  const O=[254,438],s=i===3?178:lerp(178,89,ramp(u,.04,.67))
  const end=[O[0]+s,O[1]+s*root]
  grid()
  arrow(84,438,628,438,sub,3,14);arrow(254,804,254,296,sub,3,14)
  if(i===4)arc(...O,89,0,tau,white+'7f',3,false,[7,6])
  const f=i===3?ramp(u,.05,.62):1
  const tx=lerp(O[0],end[0],f),ty=lerp(O[1],end[1],f)
  line(...O,tx,438,a,6);line(tx,438,tx,ty,b,6)
  arrow(...O,tx,ty,d,7,18)
  mark(tx,ty,d,9)
  math(i===3?'1':'1/2',O[0]+s/2,398,33,a)
  math(i===3?'−√3':'−√3/2',end[0]+87,438+(.5*s*root),37,b)
  if(i===3)math('A = 2',335,747,40,d)
  else{
    arc(...O,64,0,pi/3,d,4)
    math('−60°',147,561,39,d)
    math('φ = −π / 3',445,760,43,d)
  }
}
module.exports={rundtisch,teile,scheinloesung,entwicklung,zeiger}
