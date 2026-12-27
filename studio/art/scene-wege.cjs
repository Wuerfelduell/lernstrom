const {pi,tau,lerp,ease,ramp,sat,num}=require('./paint.cjs')
function produktzeichen({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,arc}){
 grid()
 const f=ramp(u,.04,.65),X=k=>151+138*k
 if(i===2||i===3){
   math('∏',271,389,88,b)
   math('4',271,313,28,b)
   math('k = 1',271,453,25,b)
   math('k + 1',414,355,41,a)
   line(351,385,477,385,white,3)
   math('k',414,422,41,a)
 }else text(['Vier Faktoren','Zähler = Nenner + 1','','','Paarweise kürzen','Nur die äußeren Werte bleiben'][i],360,387,33,a)
 for(let k=0;k<4;k++){
   const x=X(k),y=609,sel=[1,2,3].includes(i)&&Math.min(3,Math.floor(f*4))===k
   if(sel)box(x-51,y-96,102,192,21,ink,a)
   for(let j=0;j<2;j++){
     let cut=j?k>0:k<3
     let m=i<4?0:i===5?1:sat((f*3)-(k-j))
     const Y=y+(j?42:-42)
     math(String(k+2-j),x,Y,54,cut&&m>.5?sub:j?b:a)
     if(cut&&m>0)line(x-27,Y+25,x-27+54*m,Y+25-50*m,d,5)
   }
   line(x-39,y,x+39,y,white,4)
   if(k<3)math('·',x+69,y,48,white)
   if(i===2||i===3)math('k = '+(k+1),x,749,26,sel?a:sub)
   if(i===5)for(let [n,v,c] of [[0,42,b],[3,-42,a]])if(k===n)arc(x,y+v,36,0,tau*f,c,4)
 }
 if(i===5)math('5 / 1 = 5',360,781,46,white)
}
function umstellen({i,u,t,a,b,d,white,sub,ink,grid,text,math,box,line,pathLine,arrow,layer}){
  grid()
  let steps=['y (1 + x) = 6x','y + xy = 6x','y = 6x − xy','y = x (6 − y)','x = y / (6 − y)','4 = 6 · 2 / (1 + 2)']
  if(i<2){
    math('y =',207,535,64,white)
    math('6x',440,449,70,a)
    line(299,533,578,533,white,5)
    math('1 + x',440,615,70,b)
    if(i===1){
      box(310,555,256,115,23,null,d,4)
      arrow(299,631,179,733,d,5,15,ramp(u,.04,.57))
      math('1 + x ≠ 0',245,779,43,d)
    }else{
      text('Oben und unten',360,332,32,sub)
      text('Nach x auflösen',360,777,34,a)
    }
    return
  }
  const first=i<=2?0:i===3?1:i===4?2:3
  const last=i===2?1:i===3?3:i===4?4:5
  const sy=last-first===1?420:352
  for(let k=first;k<=last;k++){
    const y=sy+(k-first)*193,c=k===last?a:sub
    if(k>first)arrow(360,y-119,360,y-72,b,4,14,ramp(u,.06,.52))
    layer(k===last?ramp(u,.04,.42):1,()=>{
      box(87,y-56,546,112,23,ink,k===last?a:b+'68')
      math(steps[k],360,y+3,49,c,487)
    })
  }
}
function kompass({i,u,t,a,b,d,white,sub,ink,grid,text,line,math,plot,mark,arrow,layer,box}){
 grid()
 const P=(x,y)=>[183+31*x,737-31*y]
 const pts=[[0,0],[8,8],[5,11],[5,12]],f=ramp(u,0,.68)
 for(let k=0;k<=12;k++)line(...P(0,k),...P(9,k),white+'1f',2)
 for(let k=0;k<=9;k++)line(...P(k,0),...P(k,12),white+'1f',2)
 arrow(...P(0,0),...P(0,13.3),sub,3,14)
 arrow(...P(0,0),...P(10,0),sub,3,14)
 text('N',151,327,26,sub);text('O',517,737,26,sub)
 text('Start',171,781,24,white)
 const active=i===0?2:i===1?0:i<4?1:2
 for(let k=0;k<=active;k++){
   const [x,y]=pts[k],[X,Y]=pts[k+1],c=[a,b,d][k]
   const v=i===0?sat(f*3-k):active===k&&![3,5].includes(i)?f:1
   arrow(...P(x,y),...P(X,Y),c,6,16,v)
   if(k===active&&(i===1||i===2)){
     line(...P(x,y),...P(X,y),c,3,[7,6])
     line(...P(X,y),...P(X,Y),c,3,[7,6])
     const [a0,b0]=P((x+X)/2,y)
     math(num(X-x),a0,b0+32,31,c)
     math(num(Y-y),P(X,0)[0]+(k?-26:28),P(0,(y+Y)/2)[1],31,c)
   }
 }
 mark(...P(0,0),white,7)
 if(i>=3){
   const H=i===3?11:12
   line(...P(0,H),...P(5,H),d,3,[6,7])
   line(...P(5,H),...P(5,0),d,3,[6,7])
   text(H,150,P(0,H)[1],27,d)
   text('5',P(5,0)[0],771,28,d)
   if(i===5)arrow(...P(0,0),...P(5,H),white,6,17,f)
   if(i!==4||f>.94)mark(...P(5,H),d)
 }
 const tags=['NO','NW','N'],values=['(8, 8)','(−3, 3)','(0, 1)']
 for(let k=0;k<=active;k++){
   const x=555,y=384+k*104,c=[a,b,d][k]
   text(tags[k],x,y,25,c);math(values[k],x,y+40,30,white)
 }
 if(i===5)math('13 km',551,695,35,d)
}
function schatten({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,pathLine,layer,arc}){
  grid()
  // Oblique projection. The rod's foot is the local origin on the grid.
  const P=(x,y,z=0)=>[273+52*x-30*y,657-15*x-26*y-50*z]
  const F=P(0,0),H=P(0,0,6),S=P(4,-2)
  const f=ramp(u,.08,.78)
  pathLine([P(-1,-3),P(5,-3),P(5,2),P(-1,2)],b+'94',3,[],true,b+'12')
  for(let j=-1;j<=5;j++)line(...P(j,-3),...P(j,2),white+'33',2)
  for(let j=-3;j<=2;j++)line(...P(-1,j),...P(5,j),white+'33',2)
  line(...F,...H,a,12)
  mark(...F,white);mark(...H,a)
  math('P',239,346,35,a);math('F',256,702,33,white)
  line(208,357,208,657,a+'94',2)
  math('6',180,505,36,a)
  if(i>=1){
    const frac=i===1?.59*f:i===2?.59+.41*f:1
    arrow(...H,...S,d,5,21,frac)
    const T=w=>P(2*w,-w,6-3*w)
    const V=T(2*frac)
    mark(...V,d,7)
    if(i===2){
      line(...V,...P(4*frac,-2*frac),white,3,[7,9])
      math('z ≈ '+num(6*(1-frac)),531,460,31,d)
    }
    if(i>=2)mark(...T(1),d,6)
    if(i>=3)math('S',571,616,37,d)
    if(i>=4){
      line(...F,...P(4,0),b,4,[8,7])
      line(...P(4,0),...S,b,4,[8,7])
      arrow(...F,...S,b,7,18,i===4?f:1)
      math('4',351,595,30,b);math('−2',525,675,30,b)
    }
  }
  text(['Senkrechter Stab','Richtung des Lichts','Zwei Schritte ab P','Schattenpunkt','Vektor von F nach S','Länge am Boden'][i],360,806,32,white)
}
function kofaktor({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,pathLine,layer,arc}){
  grid()
  const M=[[0,2,0],[1,1,3],[2,0,4]],f=ramp(u,.05,.67)
  const small=i===3?ramp(u,.25,.78):i>3?1:0
  if(i>=4)math('−2  ·',166,519,47,d)
  for(let j=0;j<3;j++)for(let k=0;k<3;k++){
    const focus=j===0&&k===1,discard=j===0||k===1
    const base=focus?a:i===0&&j===0||i>2&&!discard?b:sub
    const x=lerp(187+171*k,k===0?354:528,small),y=lerp(381+133*j,j===1?448:584,small)
    layer(discard?1-ramp(small,0,.29):1,()=>{
      box(x-68,y-55,136,110,24,ink,base,focus?4:2)
      math(num(M[j][k]),x,y+3,53,base)
      if(i===2)layer(f,()=>{
        const sign=(j+k)%2?'−':'+'
        box(x+28,y-58,44,40,9,focus?a:sub)
        math(sign,x+50,y-35,37,ink)
      })
    })
  }
  if(i===3){
    layer(1-small,()=>{
      line(97,381,lerp(97,623,sat(u*5)),381,d,6)
      line(358,315,358,lerp(315,712,sat(u*5)),d,6)
    })
  }
  if(i>=4){
    line(264,379,264,653,b,5);line(618,379,618,653,b,5)
    if(i===4){
      arrow(391,478,490,553,a,5,16,sat(f*2))
      arrow(491,478,391,553,d,5,16,sat(f*2-1))
    }
  }
  const msg=['Zeile mit zwei Nullen','Zwei mal Kofaktor','Position 1 + 2 = 3','Übrig bleibt der Minor','4 − 6 = −2','−2 · (−2) = 4'][i]
  text(msg,360,786,35,i===2?d:b)
}
module.exports={produktzeichen,umstellen,kompass,schatten,kofaktor}
