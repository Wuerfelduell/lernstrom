const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
const {profile,polar}=require('./spur.cjs')
function waerme(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,radial,i,u,t}=p
 const f=ramp(u,.08,.78)
 const K=i===0?f*15:i===1?15:i===2?f:i===3?1:i===4?1+14*f:15
 const temp=20+K
 const warm='#ffa275',cold='#7aebff',color=k=>'rgb('+[114+141*k,238-93*k,255-161*k].map(Math.round).join(',')+')'
 const n=i===2?1:2
 grid()
 text(i===2?'Ein Kilogramm':i===3?'Zwei Kilogramm':'Modellkörper',261,317,31,white)
 const Y=val=>660-(val-20)*19
 box(513,345,48,350,24,ink,white+'a5',3)
 box(526,Y(temp),22,687-Y(temp),10,color(K/15))
 dot(537,697,41,ink);arc(537,697,42,0,tau,white,3);dot(537,697,28,color(K/15))
 for(let z=20;z<=35;z++){
   line(566,Y(z),z%5?576:591,Y(z),sub,z%5?2:3)
   if(z%5===0)math(z+'°',622,Y(z),28,white)
 }
 if(i===1){
  arrow(461,660,461,375,warm,5,16,f)
  text('+15 K',405,515,27,warm)
 }
 for(let j=0;j<n;j++){
   const x=(i===1?205:248)+(j-(n-1)/2)*139
   at(x,525,()=>{
    radial(0,0,124,warm+'19')
    pathLine([[-63,-72],[63,-72],[63,66],[-63,66]],color(K/15),3,[],true,ink)
    pathLine([[-63,-72],[63,-72],[63,66],[-63,66]],color(K/15),2,[],true,color(K/15).replace('rgb','rgba').replace(')',',.27)'))
    for(let n=0;n<9;n++){
     const phase=(8+K*.46)*t+2*n+j,m=1.5+K*.31
     dot(-37+37*(n%3)+m*Math.sin(phase),-40+37*Math.floor(n/3)+m*Math.cos(phase*1.35),8,color(K/15))
    }
    text('1 kg',0,108,27,sub)
    if(i!==1){
     for(let q=0;q<3;q++){
       const s=(t*.86+q/3)%1
       layer(Math.sin(s*pi),()=>arrow((q-1)*35,-105-29*s,(q-1)*35,-92,warm,4,10))
     }
    }
   })
 }
 const msg=i<2?num(temp,0)+' °C':num(500*n*K,0)+' J'
 text(msg,248,742,44,K>1?warm:cold)
}
function gegenstrom(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,i,u,t}=p
 const warm='#ff977d',cold='#76dfff'
 const X=q=>133+454*q,hot=q=>80-30*q,cool=q=>60-30*q,Y=v=>815-3.1*v
 grid()
 for(let j=0;j<2;j++){
  const y=375+112*j,co=j?cold:warm
  const forward=(t*.32)%1
  box(81,y-34,558,68,31,co+'15',co,2.4)
  for(let k=0;k<8;k++){
   const v=(forward+k/8)%1,x=X(j?1-v:v)
   layer(Math.min(1,8*v,8*(1-v)),()=>arrow(x+(j?17:-17),y,x+(j?-17:17),y,co,4,12))
  }
  if(i>=j+1)for(let k=0;k<2;k++){
    const n=(j?cool:hot)(k)
    box(X(k)-59,y-24,118,48,14,ink)
    math(n+' °C',X(k),y,29,co)
  }
 }
 for(let k=0;k<=5;k++)arrow(176+74*k,416,176+74*k,446,d,3,10)
 if(i===0){
   text('Zwei getrennte Ströme',360,641,33,white)
   arrow(208,700,512,700,warm,5,15)
   arrow(512,753,208,753,cold,5,15)
   return
 }
 const progress=i===1?ramp(u,.03,.69):1
 line(X(0),Y(80),X(progress),Y(hot(progress)),warm,5)
 if(i>1){
   const f=i===2?1-ramp(u,.03,.69):0
   line(X(1),Y(30),X(f),Y(cool(f)),cold,5)
 }
 for(let j=0;j<2;j++){
   const x=X(j)
   mark(x,Y(hot(j)),warm)
   math(hot(j)+'°',x-45+90*j,Y(hot(j)),26,warm)
   if(i>1){mark(x,Y(cool(j)),cold);math(cool(j)+'°',x-45+90*j,Y(cool(j)),26,cold)}
 }
 if(i>=3){
   const q=i===3?0:i===4?1:ramp(u,.02,.96)
   const x=X(q),yt=Y(hot(q)),yb=Y(cool(q))
   box(x-12,406,24,50,10,d+'15',d+'70',2)
   arrow(x,yb,x,yt,d,4,11);arrow(x,yt,x,yb,d,4,11)
   mark(x,yt,warm,6);mark(x,yb,cold,6)
   text('20 K',360,792,33,d)
 }else text(i===1?'Rot kühlt ab':'Blau erwärmt sich',360,791,29,sub)
}
const gears=[[12,54,170,412],[24,108,332,412],[10,43,332,662],[30,129,504,662]].map(([z,r,x,y])=>({z,r,x,y,shape:profile(z,r)}))
function uebersetzung(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 const f=i===5?Math.min(1,u/.89):u
 const spin=tau*6*f
 grid()
 const middle=pi/24-spin/2
 line(332,412,332,662,b+'60',16)
 line(332,412,332,662,b,3,[4,10])
 const label=i===2?'eine Welle':'Stufe 2'
 text(label,208,570,28,i===2?b:sub)
 text('Stufe 1',156,300,27,sub)
 if(i===2)arrow(287,570,326,570,b,4,11)
 for(let [j,{r,x,y,z,shape}] of gears.entries()){
   const co=[a,b,b,d][j],theta=[spin,middle,-spin/2,pi/30+spin/6][j]
   const dim=i===1&&j>1||i===3&&j<2
   layer(dim?.36:1,()=>{
    at(x,y,()=>{
      pathLine(shape,co,2,[],true,ink)
      pathLine(shape,co,0,[],true,co+'33')
      arc(0,0,r*.68,0,tau,co,2)
      for(let v=0;v<5;v++){
       const q=v*tau/5
       line(...polar(r*.15,q),...polar(r*.67,q),co+'85',r*.10)
      }
      dot(0,0,r*.2,ink);arc(0,0,r*.2,0,tau,co,2)
    },theta)
    const phase=[spin,-spin/2,-spin/2,spin/6][j]-pi/2
    const [dx,dy]=polar(r*.71,phase)
    line(x,y,x+dx,y+dy,white,3)
    mark(x+dx,y+dy,co,r>80?8:6)
   })
 }
 text('12',169,505,28,a)
 text('24',497,415,30,b)
 text('10',332,751,28,b)
 text('30',615,787,29,d)
 if(i===5||i===0){
   const steps=Math.min(6,Math.floor(f*6+.00001))
   const msg=i!==5?'6 → ?':steps===6?'6 → 1':steps+' → '+steps+'/6'
   box(457,286,200,68,17,ink,d+'65')
   math(msg,557,321,38,d)
 }else{
   math(['','÷ 2','3 U','÷ 3','÷ 6'][i],546,323,43,i<3?b:d)
 }
 const turns=i===5?'gleicher Drehsinn':i===2?'fest gekoppelt':'Zähne'
 text(turns,186,801,27,sub)
}
function fraesen(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,i,u,t}=p
 grid()
 const z=ramp(u,.08,.84)
 const end=i===0||i===2?Math.min(1,1.5*u):i===1?.25*ramp(u,.04,.48):1
 const angle=i<=2?end*tau:tau*u*2
 const xp=360,yp=456
 at(xp,yp,()=>{
   dot(0,0,109,ink);arc(0,0,110,0,tau,a,3)
   for(let j=0;j<4;j++)at(0,0,()=>{
     pathLine([[0,48],[55,114],[39,138],[-18,112],[-44,64]],a,2.7,[],true,a+'2f')
     line(41,137,55,115,b,12)
     dot(28,92,8,ink)
   },pi/2*j)
   dot(0,0,36,ink);arc(0,0,36,0,tau,sub,3)
   arc(0,0,56,0,tau,a+'99',2)
 },angle)
 arc(xp,yp,163,-pi/2,-pi/2+angle,d,4)
 let k=Math.min(4,Math.floor(4*end+.0001))
 if(i<3){
   text(k+' / 4',591,404,34,d)
   for(let j=0;j<4;j++){
     const x=112+124*j
     box(x,680,119,53,10,j<k?b+'3b':ink,j<k?b:sub,2)
     math('0,05',x+59,707,28,j<k?b:sub)
   }
   text(num(k*.05,2)+' mm',360,790,39,white)
 }else{
   text('Zeitlupe',557,371,22,sub)
   text(i===3?'500 Runden pro Minute':'0,20 mm je Runde',360,669,32,white)
   const rounds=i===3?Math.round(z*500):i===4?Math.round(z*500):500
   box(96,732,528,14,7,sub+'25')
   if(rounds>0)box(96,732,528*rounds/500,14,7,d)
   text(i===3?rounds+' U':num(.2*rounds,1)+' mm',360,791,36,d)
 }
}
function band(p){
 const {a,b,d,white,sub,ink,grid,math,line,mark,arrow,box,arc,dot,layer,text,pathLine,at,clip,i,u,t,age}=p
 grid()
 const z=ramp(u,.03,.8),L=i===5?2:1,scale=220,v=scale/2
 const elapsed=i===1?0:i===3?Math.min(age,2):i===5?Math.min(age,4):age
 const shift=elapsed*v,front=i===5?566:480
 const Y=594
 const belt=()=>{box(53,Y,614,77,38,ink,sub,3)
  for(let j=0;j<9;j++){
    const x=92+67*j
    arc(x,Y+38,30,0,tau,a,3)
    at(x,Y+38,()=>{
      line(-24,0,24,0,a+'a3',5);line(0,-24,0,24,a+'a3',5);dot(0,0,6,white)
    },shift/30)
  }
  line(83,Y,635,Y,white,5)}
 belt()
 clip(53,403,614,190,()=>{
   for(let j=-5;j<=3;j++){
     const x=front+shift+j*L*scale
     box(x-132,480,132,110,5,'#352f2d',d,3)
     box(x-78,481,26,106,1,d+'47')
     box(x-121,520,33,50,5,white)
     for(let q=0;q<7;q++)line(x-115+3.5*q,531,x-115+3.5*q,559,ink,q%3?1:2)
     line(x,465,x,591,b,4)
   }
 })
 const arrived=elapsed%(2*L)<.25
 line(front,382,front,702,arrived?white:b,3,[8,6])
 mark(front,395,arrived?white:b,9)
 const dim=(x1,x2,y,col)=>{
   arrow(x1,y,x2,y,col,3,11)
   arrow(x2,y,x1,y,col,3,11)
   line(x1,y-9,x1,y+18,col,2);line(x2,y-9,x2,y+18,col,2)
 }
 if(i===1||i===5){
  const x=front-scale*L
  dim(x,front,359,d)
  math(L+' m',(x+front)/2,317,36,d)
  if(i===1){
   dim(x,front-132,428,a);dim(front-132,front,428,b)
   math('0,4 m',x+44,392,25,a);math('0,6 m',front-66,392,25,b)
  }
 }else{
  arrow(117,390,329,390,a,6,18)
  text(i>=2?'0,5 m/s':'Band',213,330,32,a)
 }
 const s=i===0?'Stück pro Minute?':i===1?'Abstand der Vorderkanten':i===2?num(.5*elapsed,1)+' m':i===4?'30 pro Minute':num(elapsed,1)+' s'
 text(s,360,763,35,i===4?d:white)
}
module.exports={waerme,gegenstrom,uebersetzung,fraesen,band}
