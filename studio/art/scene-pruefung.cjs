const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function rang({i,t,u,age,clip,plot,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d}){
  const px=x=>155+66*x,py=y=>735-62*y
  const p=(x,y)=>[px(x),py(y)]
  for(let k=1;k<=6;k++){
    line(...p(k,-.4),...p(k,6.1),sub+'3a',1)
    line(...p(-.4,k),...p(6.7,k),sub+'3a',1)
    if(k===5||k===1){math(k,px(k),768,25,sub);math(k,122,py(k),25,sub)}
  }
  arrow(...p(-.6,0),...p(7,0),sub,2,12);arrow(...p(0,-.5),...p(0,6.35),sub,2,12)
  math('x',628,747,29,sub);math('y',122,340,29,sub)
  const shift=i<4?0:i===4?ramp(u,.2,.76):1
  const delta=Math.round(shift*10)/10
  line(...p(-.33,5.33),...p(5.33,-.33),a,8)
  if(i)layer(i===1?ease(age):1,()=>line(...p(-.33,5.33+delta),...p(5.33+delta,-.33),b,5,[18,13]))
  badge('x + y = 5',458,360,a,27)
  if(i)badge('2x + 2y = '+num(10+delta*2),463,438,b,26)
  if(i===2||i===5){
    layer(ramp(u,.02,.34),()=>badge(i===2?'0 = 0':'0 = 2 ?',529,534,i===2?a:d,27))
  }
  if(i===0||i===3){
    const x=i===3?Math.round(50*ramp(u,.05,.79))/10:2+Math.sin(t)
    mark(...p(x,5-x),d,10)
    if(i===3){
      line(...p(x,0),...p(x,5-x),d,2,[6,8])
      line(...p(0,5-x),...p(x,5-x),d,2,[6,8])
      badge('('+num(x)+' | '+num(5-x)+')',500,542,d,24)
    }
  }
}
function gerade({i,t,u,age,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d,pathLine}){
  grid()
  // World axes project onto an oblique plane. Wall vertices all satisfy x+y+z=9.
  const P=([x,y,z])=>[161+55*x-19*y,678-20*x+30*y-49*z]
  const wall=[[9,0,0],[4,5,0],[0,5,4],[5,0,4]].map(P)
  const ray=k=>P([1+2*k,2,k])
  const s=i===0?.1+.25*u:i===1?ramp(u,.04,.68):i===2?1+1.6*ramp(u,.05,.76):i===3?2.6:i===4?2.6-.6*ramp(u,.11,.73):2
  pathLine(wall,a,3,[],true,a+'3d')
  for(let k=1;k<=4;k++)line(...P([9-k,k,0]),...P([5-k,k,4]),a+'68',2)
  for(let k=1;k<=3;k++)line(...P([9-k,0,k]),...P([4-k,5,k]),a+'68',2)
  pathLine([ray(0),ray(3.47)],sub+'90',2,[5,9])
  line(...ray(2),...ray(3.7),d+'8f',3,[4,8])
  arrow(...ray(0),...ray(s),b,8)
  mark(...ray(0),d);badge('P',121,784,d,22)
  if(i===1){
    const q=P([3,2,0])
    pathLine([ray(0),q,ray(1)],d,3,[4,8])
    math('+2',240,752,32,d)
    math('+1',330,658,32,d)
  }
  if(i>=2){mark(...ray(s),b,8);badge('t = '+num(s,1),465,760,b)}
  badge('x + y + z = 9',295,314,a,26)
  if(i>=4){
    mark(...ray(2),d,9)
    layer(i===4?ramp(u,.3,.81):1,()=>badge(i===4?'S':'S (5 | 2 | 2)',531,551,d,24))
  }
}
function grenzwert({i,t,u,age,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d,pathLine}){
  grid()
  if(i===1||i===2){
    math(i===1?'3² − 9':'(x − 3)(x + 3)',360,396,59,a)
    line(130,465,590,465,white,4)
    math(i===1?'3 − 3':'x − 3',360,531,59,b)
    if(i===1)layer(ramp(u,.18,.5),()=>badge('0 / 0  ?',360,682,d,44))
    else{
      layer(ramp(u,.28,.66),()=>{
        line(180,437,333,350,d,5);line(280,563,447,492,d,5)
        badge('x ≠ 3',360,682,d,28)
      })
    }
    return
  }
  const P=(x,y)=>[360+135*(x-3),560-105*(y-6)]
  const move=i===0?1.8-1.6*ramp(u,.05,.9):i===3?1.3:i===4?1.3-1.29*ramp(u,.02,.7):.01
  const p=Math.round(move*100)/100
  for(let k=-2;k<=2;k++){
    line(...P(k+3,4),...P(k+3,8),sub+'44',2)
    line(...P(1,k+6),...P(5,k+6),sub+'44',2)
    math(k+3,P(k+3,6)[0],807,24,sub)
    math(k+6,53,P(3,k+6)[1],23,sub)
  }
  line(...P(1,4),...P(5,8),a,6)
  line(...P(3,4),...P(3,8),d,3,[7,9])
  for(let side of [-1,1]){
    const x=3+side*p,Y=x+3,col=side===1?b:a
    if(i!==5)mark(...P(x,Y),col,7)
    const X=side===1?483:227,yy=side===1?686:412
    badge(num(x,2)+' → '+num(Y,2),X,yy,col,23)
  }
  dot(...P(3,6),12,ink);arc(...P(3,6),12,0,tau,d,4)
  if(i===5)badge('6',436,548,d,29)
}
function kette({i,t,u,age,plot,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d}){
  const P=(x,y)=>[360+126*x,582-126*y]
  line(65,582,655,582,sub+'bb',2)
  line(360,340,360,807,sub+'bb',2)
  for(let k of [-1,1]){
    line(...P(-2.3,k),...P(2.3,k),sub+'45',2,[6,7])
    math(k===1?'1':'−1',54,P(0,k)[1],24,sub)
  }
  plot(x=>P(x,Math.sin(x)),-2.27,2.27,111,a,6)
  plot(x=>P(x,Math.sin(3*x)),-2.27,2.27,170,b,6,i===0?ramp(u,.01,.74):1,true)
  badge('sin x',188,329,a);badge('sin(3x)',511,329,b)
  if(i===1){
    const x=ramp(u,.08,.87)*.42
    for(const [col,k] of [[a,1],[b,3]])mark(...P(x,Math.sin(k*x)),col,8)
    line(...P(x,0),...P(x,Math.sin(3*x)),d,3,[7,6])
  }else if(i>1){
    const k=i===2?1:i===3?1+ramp(u,.08,.85)*2:3
    if(i===2||i===3||i===5)line(...P(-1.3,-1.3),...P(1.3,1.3),a,3,[7,6])
    if(i>=3)line(...P(-1.35/k,-1.35),...P(1.35/k,1.35),d,5)
    badge('m = '+num(k),540,787,d,25)
  }
  mark(...P(0,0),white,7)
}
function summe({i,t,u,age,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d}){
  grid()
  const w=43,xs=[86,170,286,445]
  const count=i===0?1+Math.floor(4*ramp(u,.06,.93)):4
  for(let k=1;k<=4;k++){
    const start=xs[k-1],col=k%2?a:b
    if(k>count)continue
    for(let n=0;n<k*k;n++){
      const j=n%k,h=Math.floor(n/k)
      const fade=i===1?ramp(u,(k-1)/5,k/5):1
      layer(fade,()=>box(start+(w-3)*j,568-(h+1)*(w-3),w-9,w-9,6,col+'b1',col,1))
    }
    math(k+'²',start+k*20-2,617,35,col)
    if(i>0)math(String(k*k),start+k*20-2,710,38,col)
  }
  if(i>=2){
    text(i===2?'{':i===5?'…':'=',72,709,37,sub)
    for(let k=0;k<3;k++)math(i===2?',':'+',[144,274,421][k],711,31,sub)
    if(i===2)text('}',624,709,37,sub)
  }
  if(i===5){
    let n=4+Math.round(96*ramp(u,0,.7))
    badge('n = '+n,139,337,b,25);badge('Σ = '+(n*(n+1)*(2*n+1)/6),475,337,d,26)
  }else if(i>2)badge('Summe = '+(i===3?'?':'30'),360,341,d,27)
  else badge(i===0?'k²':'Table',360,338,d,25)
}
module.exports={rang,gerade,grenzwert,kette,summe}
