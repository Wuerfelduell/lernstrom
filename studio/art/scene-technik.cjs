const {pi,tau,lerp,ease,ramp,sat,num}=require('./paint.cjs')
function rampe({i,u,t,a,b,d,white,sub,ink,grid,text,line,arc,arrow,mark,box,at,math,pathLine,layer}){
  grid()
  const th=pi/6,c=Math.cos(th),s=Math.sin(th)
  const base=[365,539],P=[base[0]-49*s,base[1]-49*c],L=216
  const Q=[P[0]-L*s*c,P[1]+L*s*s],R=[P[0]+L*c*s,P[1]+L*c*c],G=[P[0],P[1]+L]
  const x=base[0]-280,y=base[1]+280*s/c
  pathLine([[x,y],[638,base[1]-273*s/c],[638,y]],sub,3,[],true,a+'14')
  arc(x,y,105,-th,0,a,5);math('30°',234,y-33,30,a)
  at(...P,()=>{box(-79,-48,158,96,12,ink,white,4);box(-65,-34,130,68,8,a+'24')},-th)
  if(i>=1&&i<=4){
    const phi=(i===1?ramp(u,.1,.76):1)*th
    at(...P,()=>{
     line(-254,0,254,0,sub,2,[7,7])
     line(0,-201,0,242,sub,2,[7,7])
    },-phi)
  }
  if(i<5){
    arrow(...P,...G,white,6,20,i===0?ramp(u,.04,.5):1)
    math('G',G[0],G[1]+34,32,white)
  }
  if(i>=2){
    arrow(...P,...Q,b,7,18,i===2?ramp(u,.08,.53):1)
    if(i<=4){
      line(...Q,...G,d,3,[7,6])
      arc(...G,75,-pi/2-th,-pi/2,b,4)
      math('30°',302,601,25,b)
    }
    text(i===2?'parallel':'40 N',182,531,30,b)
  }
  if(i>=4){
    arrow(...P,...R,d,6,19,i===4?ramp(u,.05,.6):1)
    if(i===4)line(...R,...G,b,3,[7,6])
    text('69,3 N',507,633,26,d)
  }
  if(i===5){
    const H=[P[0]-L*c*s,P[1]-L*c*c]
    arrow(...P,...H,a,6,18,ramp(u,.03,.44))
    text('69,3 N',178,346,26,a)
  }
  mark(...P,white,7)
  const msg=['Gewichtskraft','Mitgedrehte Achsen','Sinus der Neigung','Entlang der Rampe','Senkrecht zur Rampe','Die Normalkraft gleicht aus'][i]
  text(msg,360,802,32,i===5?a:i>1?b:white)
}
function federreihe({i,u,t,a,b,d,white,sub,ink,grid,text,line,arrow,mark,box,math,pathLine,layer}){
  grid()
  const inc=i===0?0:i===1?ramp(u,.05,.78):1,L=116
  const left=104,mid=left+L+65*inc,right=mid+L+130*inc
  for(let k=0;k<8;k++)line(68,396+18*k,98,416+k*18,sub,3)
  line(100,393,100,563,white,7)
  function spring(x1,x2,color,amt){
    let pts=[[x1,478],[x1+15,478]]
    for(let k=0;k<16;k++)pts.push([lerp(x1+15,x2-15,(k+.5)/16),478+(k%2?34:-34)])
    pts.push([x2-15,478],[x2,478]);pathLine(pts,color,5)
    text(amt+' N/cm',(x1+x2)/2,384,29,color)
  }
  spring(left,mid,a,6);spring(mid,right,b,3)
  mark(mid,478,white,8);mark(right,478,b,7)
  if(i>=1){arrow(right+5,478,right+111,478,d,6,19,inc);text('12 N',right+54,412,29,d)}
  for(const [j,end,c,label,dx] of [[2,mid,a,'+ 2 cm',65],[3,right,b,'+ 4 cm',130]]){
    if(i<j)continue
    line(end,536,end,641,c,2,[6,7])
    line(end-dx,553,end-dx,641,sub,2,[6,7])
    arrow(end-dx,620,end,620,c,5,14,i===j?ramp(u,.06,.65):1)
    text(label,end-dx/2,682,32,c)
  }
  if(i>=4){
    line(left+2*L,737,right,737,d,4)
    for(let x of [left+2*L,right])line(x,728,x,746,d,4)
    math('6 cm',(left+2*L+right)/2,787,34,d)
  }else text(['Zugfedern in Reihe','Gleiche Zugkraft','Erste Verlängerung','Zweite Verlängerung'][i],360,787,32,white)
}
function streckenlast({i,u,t,a,b,d,white,sub,ink,grid,text,line,arrow,mark,box,math,pathLine,layer}){
  grid()
  const X=x=>92+67*x,beam=604,fill=i===0?ramp(u,.08,.7):1,shift=i<3?0:i===3?ramp(u,.05,.73):1
  for(const x of [0,8]){
    const p=X(x)
    pathLine([[p,beam+9],[p+27,beam+54],[p-27,beam+54]],white,3,[],true,ink)
    if(x===8)for(let k of [-16,16])mark(p+k,beam+62,sub,5)
    line(p-39,beam+70,p+39,beam+70,sub,3)
    text(x?'B':'A',p,beam+103,31,white)
  }
  box(X(0)-15,beam-11,566,22,6,ink,white,3)
  const y=388
  layer(1-shift*.81,()=>{
    box(X(1),y,X(5)-X(1),199,3,a+'22')
    line(X(1),y,X(5),y,a,4)
    for(let n=0;n<9;n++)arrow(X(1+n/2),y,X(1+n/2),580,a,4,14,sat(fill*2-n*.1))
  })
  if(i<3)text('3 kN/m',X(3),332,34,a)
  if(i>=3)layer(shift,()=>{
    arrow(X(3),350,X(3),581,d,9,22)
    text('12 kN',X(3),313,37,d)
    mark(X(3),beam,d)
  })
  for(let j=0;j<=8;j++){
    line(X(j),624,X(j),639,white,2)
    if(j&&j<8)text(j,X(j),666,24,sub)
  }
  if(i>=4){
    arrow(X(8),584,X(8),493,b,7,20,i===4?ramp(u,0,.52):1)
    text(i===4?'B ?':'4,5 kN',577,451,31,b)
  }
  if(i===5){
    arrow(X(0),584,X(0),432,b,7,20,ramp(u,0,.56))
    text('7,5 kN',123,358,30,b)
  }
  const limits=i<=2?[1,5]:i===3?[0,3]:[0,8],x0=X(limits[0]),x1=X(limits[1])
  line(x0,757,x1,757,d,3)
  for(const x of [x0,x1])line(x,745,x,769,d,4)
  math((limits[1]-limits[0])+' m',(x0+x1)/2,799,33,d)
}
function hydraulik({i,u,t,a,b,d,white,sub,ink,grid,text,box,line,pathLine,arrow,math,layer,mark}){
  grid()
  const q=i<4?0:i===4?ramp(u,0,.86):1,left=463+132*q,right=537-33*q
  for(const [cx,w,y,col,lbl] of [[154,68,left,a,'2 cm²'],[474,272,right,b,'8 cm²']]){
    const l=cx-w/2,r=cx+w/2
    box(l,y,w,728-y,0,'#487fe866')
    line(l,387,l,728,sub,5);line(r,387,r,728,sub,5)
    box(l+1,y-16,w-2,18,4,ink,col,3);box(cx-10,y-49,20,33,3,col)
    line(cx-32,y-49,cx+32,y-49,col,6)
    math(lbl,cx,787,31,col)
  }
  box(120,682,490,46,0,'#234370')
  line(120,728,610,728,sub,4);line(188,682,338,682,sub,4)
  if(i>=1){
    arrow(154,left-118,154,left-56,a,6,18,i===1?ramp(u,0,.55):1)
    text('20 N',154,left-150,32,a)
  }
  if(i>=2){
    text('10 N/cm²',476,622,31,white)
    for(let j=0;j<4;j++)arrow(372+68*j,right+44,372+68*j,right+9,b,4,13)
  }
  if(i>=3){
    arrow(474,right-58,474,right-162,b,8,21,i===3?ramp(u,0,.57):1)
    text('80 N',552,right-174,32,b)
  }
  if(i>=4){
    line(108,463,207,463,d,3,[7,6]);line(324,537,625,537,d,3,[7,6])
    arrow(96,463,96,left,d,4,15);arrow(639,537,639,right,d,4,12)
    text(num(4*q)+' cm',253,563,28,d)
    text(num(q)+' cm',394,452,29,d)
  }
}
function gas({i,u,t,a,b,d,white,sub,ink,grid,text,box,line,pathLine,arrow,math,mark,dot,plot}){
  grid()
  const V=i<3?6:i===3?6-3*ramp(u,0,.7):i===4?3:3+ramp(u,.09,.75)
  const pres=12/V,x=105+V*74
  box(105,337,x-105,164,1,b+'18')
  pathLine([[607,337],[105,337],[105,501],[607,501]],sub,5)
  box(x,341,18,156,3,a);line(x+19,419,629,419,a,15)
  const bounce=z=>Math.abs((z%2+2)%2-1)
  for(let k=0;k<30;k++){
    const p=18+70*(k%5)
    dot(116+(x-127)*bounce(k*.183+t*(.16+.02*(k%8))),350+138*bounce(p*.043+t*(.35+.017*(k%7))),5.4,k%2?a:b)
  }
  for(const [j,c,txt] of [[0,b,num(V)+' l'],[1,a,num(pres)+' bar']]){
     text(txt,[222,506][j],561,34,c)
  }
  if(i===5){
    const X=v=>120+66*v,Y=p=>805-29*p
    arrow(120,805,120,615,sub,3,13);arrow(120,805,641,805,sub,3,13)
    text('p',90,638,23,sub);text('V',653,778,23,sub)
    plot(v=>[X(v),Y(12/v)],2,7.3,124,a,6)
    for(let v of [3,4,6]){
      mark(X(v),Y(12/v),b,5)
      text(num(v),X(v),830,22,b)
    }
    line(X(V),805,X(V),Y(pres),d,2,[6,7]);line(120,Y(pres),X(V),Y(pres),d,2,[6,7])
    text(num(pres),94,Y(pres),23,d);mark(X(V),Y(pres),d,8)
  }else{
    text('p · V',360,667,36,sub)
    math(i<2?'konstant':num(pres)+' · '+num(V)+(i===3&&u<.7?' ≈ 12':' = 12'),360,753,49,d)
  }
}
module.exports={rampe,federreihe,streckenlast,hydraulik,gas}
