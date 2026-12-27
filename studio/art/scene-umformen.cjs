const {pi,tau,lerp,ease,ramp,sat,num}=require('./paint.cjs')

function faktor({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot}){
  grid()
  let h=ramp(u,.02,.62)
  if(i<3||i===6){
    const P=x=>[240+x*120,565-23*(x+1)*(x-2)*(x-3)]
    const xs=[-1,2,3], x=i===0?lerp(-1.45,3.55,h):i===1?lerp(0,-1,h):i===2?-1:xs[Math.min(2,Math.floor(3*h))]
    line(65,565,670,565,sub,2)
    arrow(240,773,240,336,sub,2,12)
    text('p',217,348,24,sub)
    text('x',660,592,24,sub)
    clip(60,327,609,445,()=>plot(P,-1.47,3.56,150,a,5,i===0?h:1,true))
    if(i===1){
      let [X,Y]=P(x)
      line(X,565,X,Y,b,3,[7,6]);line(X,Y,240,Y,sub,2,[7,6])
    }
    if(i>1){
      xs.forEach((v,j)=>{if(j&&i<6)return
        const X=P(v)[0]
        mark(X,565,v===x?d:b,v===x?11:7)
        math(num(v),X+(j===0?-14:j===1?-20:24),605,34,white)
      })
    }
    mark(...P(x),d,10)
    if(i===0)math('p(x) = x³ − 4x² + x + 6',372,300,35,white)
    if(i===1)math('p('+num(x,2)+') = '+num((x+1)*(x-2)*(x-3),2),360,787,42,d)
    if(i===2)layer(h,()=>math('x − (−1) = x + 1',360,787,43,d))
    if(i===6)math(['x + 1 = 0','x − 2 = 0','x − 3 = 0'][xs.indexOf(x)],360,775,42,d)
    return
  }
  if(i===5){
    text('Gesucht sind zwei Zahlen',360,334,32,white)
    for(let k=0;k<2;k++){
      let m=ramp(u,k*.18,k*.18+.32),X=235+k*250
      box(X-82,400,164,101,21,ink,k?d:b)
      layer(m,()=>math(k?'−3':'−2',X,452,56,k?d:b))
    }
    layer(ramp(u,.35,.64),()=>{
      math('−2 + (−3) = −5',360,586,44,a)
      math('(−2) · (−3) = 6',360,668,44,d)
      math('(x − 2)(x − 3)',360,764,47,white)
    })
    return
  }
  const f=i===3?ramp(u,.02,.69)*2:2+ramp(u,.02,.66)*4
  math('p(x) ÷ (x + 1)',360,315,38,a)
  const rows=[
    ['x³','− 4x²','+ x','+ 6'],
    ['x³','+ x²','',''],
    ['','−5x²','+ x','+ 6'],
    ['','−5x²','− 5x',''],
    ['','','6x','+ 6'],
    ['','','6x','+ 6'],
    ['','','','0']
  ]
  rows.forEach((row,j)=>{
    let y=391+j*59,alpha=!j?1:sat((f-j+.68)/.65)
    const col=j===6?d:j%2?b:j===0?white:a
    layer(alpha,()=>{
      row.forEach((term,k)=>{if(term)math(term,149+136*k,y,35,col)})
      if(j%2){
        math('− (',78+136*((j-1)/2),y,31,b)
        math(')',360+136*((j-1)/2),y,31,b)
        line(91+136*((j-1)/2),y+29,608,y+29,sub,2)
      }
    })
  })
  math(f<2.1?'q = x²':f<4.2?'q = x² − 5x':'q = x² − 5x + 6',304,775,35,d)
}
function diskriminante({i,u,t,a,b,d,white,sub,ink,grid,text,math,box,line,pathLine,arrow,mark,plot,clip,layer}){
  grid()
  let h=ramp(u,.03,.60)
  const v=i===0?lerp(1,5.2,h):i<4?5.2:i===4?lerp(5.2,6,h):i===5?6:lerp(6,7.6,h)
  if(i===1||i===2){
    text('Zum Quadrat ergänzen',360,320,32,a)
    let w=199,r=131*h,x=190,y=390
    box(x,y,w,w,4,a+'30',a,3);math('x²',x+w/2,y+w/2,44,a)
    if(r>2){
      for(const [X,Y,W,H] of [[x+w,y,r,w],[x,y+w,w,r]]){
        box(X,Y,W,H,4,b+'25',b,2)
        layer(ramp(u,.28,.59),()=>math('bx / 2',X+W/2,Y+H/2,32,b))
      }
      box(x+w,y+w,r,r,4,d+'24',d,3)
      layer(ramp(u,.38,.72),()=>math('(b/2)²',x+w+r/2,y+w+r/2,35,d))
    }
    math(i===1?'x² + bx + b²/4':'(x + b/2)² − b²/4 + 9',360,790,40,i===1?b:d)
    return
  }
  let P=(x,y)=>[542+61*x,588-y*24]
  let g=x=>x*x+v*x+9, m=-v/2,low=g(m)
  line(65,588,658,588,sub,2);arrow(542,753,542,332,sub,2,13)
  text('x',649,618,25,sub)
  clip(63,337,593,414,()=>plot(x=>P(x,g(x)),-8,2,180,a,6,1,true))
  line(141,293,516,293,sub+'47',9)
  line(141,293,141+v/8*375,293,d,9)
  mark(141+v/8*375,293,d,9)
  math('b = '+num(v,2),598,293,30,d)
  const [X,Y]=P(m,low)
  line(X,Y,X,588,b,3,[6,6])
  if(i>2)line(X,Y,542,Y,b,2,[8,7])
  mark(X,Y,d,9)
  if(v>=6){
    const r=Math.sqrt(-Math.min(0,low))
    for(let q of new Set([m-r,m+r]))mark(...P(q,0),b,8)
    if(v===6)math('−3',X,632,31,white)
  }
  text('Höhe = '+num(low,2),360,793,35,white)
}
function cosnull({i,u,a,b,d,white,sub,ink,text,math,mark,arrow,grid,layer,line,arc,dot}){
  grid()
  const f=ramp(u,.03,.61),A=tau/3,B=2*tau/3
  const P=v=>[360+197*Math.cos(v),550-197*Math.sin(v)]
  arrow(87,550,636,550,sub,2,12);arrow(360,786,360,301,sub,2,12)
  arc(360,550,197,0,tau,white+'92',3)
  math('cos',620,582,26,sub);math('sin',399,307,26,sub)
  let ang=i===0?tau*f:i===1?0:i===2?A*f:A
  if(i===1||i>=3){
    let x=i===1?lerp(360,261.5,f):261.5
    line(x,550,360,550,b,9);layer(i===1?ramp(u,.50,.61):1,()=>math('−½',x-19,592,32,b))
    if(i>=3){
      const h=i>3?1:f
      line(x,550-215*h,x,550+215*h,b,3,[8,8])
    }else mark(x,550,d,8)
  }
  if(i!==1){
    const [x,y]=P(ang)
    line(360,550,x,y,a,5);arc(360,550,77,-ang,0,a,5);mark(x,y,a,9)
    if(i>=2)math(num(ang*180/pi,0)+'°',152,352,34,a)
    if(i===0)line(x,550,x,y,b,3,[9,8])
  }
  if(i>=4){
    let [x,y]=P(B)
    layer(i===4?f:1,()=>{line(360,550,x,y,d,5);mark(x,y,d,9)})
    if(i>=5){arc(360,550,112,-B*(i===5?f:1),0,d,4);math('240°',152,746,34,d)}
    if(i===6)line(...P(A),...P(B),b,4,[8,8])
  }
}
function cosh({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot}){
  let h=ramp(u,.02,.62)
  grid()
  if(i<3){
    const P=(x,y)=>[360+135*x,588-y*76]
    const s=i===2?-1:1,exp=Math.exp,g=x=>(exp(x)+s*exp(-x))/2
    const v=lerp(-1.61,1.61,h)
    arrow(73,588,649,588,sub,2,12)
    arrow(360,807,360,337,sub,2,12)
    text('x',641,618,25,sub)
    math(i===2?'sinh x':'cosh x',360,294,39,d)
    clip(70,336,580,481,()=>{
      if(i){
        plot(x=>P(x,exp(x)),-1.89,1.89,110,a,3)
        plot(x=>P(x,s*exp(-x)),-1.89,1.89,110,b,3)
        line(...P(v,exp(v)),...P(v,s*exp(-v)),white,3,[4,6])
        mark(...P(v,exp(v)),a,6);mark(...P(v,s*exp(-v)),b,6)
      }
      plot(x=>P(x,g(x)),-1.89,1.89,110,d,6,i?1:h,true)
      mark(...P(v,g(v)),d,8)
    })
    if(i===1)math('e⁻ˣ',98,367,32,b)
    if(i===2)math('−e⁻ˣ',109,803,32,b)
    if(i)math('eˣ',616,367,32,a)
    return
  }
  if(i===6){
    math('cosh(a + b)',360,369,57,d)
    line(130,553,590,553,sub,3)
    math('eᵃ⁺ᵇ + e⁻ᵃ⁻ᵇ',360,503,56,white)
    math('2',360,604,47,white)
    layer(h,()=>{
      box(105,697,510,87,18,ink,b)
      text('FullSimplify',271,740,32,b,'center','mono',500)
      arrow(418,740,480,740,white,3,12)
      math('0',543,740,45,d)
    })
    return
  }
  const X=j=>140+j*146
  const supers=['eᵃ⁺ᵇ','eᵃ⁻ᵇ','e⁻ᵃ⁺ᵇ','e⁻ᵃ⁻ᵇ']
  for(let k=0;k<=(i>=4?1:0);k++){
    const Y=409+k*174
    math(k?'(eᵃ − e⁻ᵃ)(eᵇ − e⁻ᵇ)':'(eᵃ + e⁻ᵃ)(eᵇ + e⁻ᵇ)',360,Y-86,37,k?b:a)
    for(let j=0;j<4;j++){
      let m=i===k+3?sat(h*4-j):1,x=X(j),mixed=j===1||j===2,col=mixed?d:k?b:a
      layer(m,()=>{
        box(x-68,Y-43,136,86,13,ink,col+'98')
        math((j?k&&mixed?'− ':'+ ':'')+supers[j],x,Y,38,col,125)
        if(i===5&&mixed)line(x-52,Y+32,x-52+h*104,Y+32-h*64,white,4)
      })
    }
  }
  if(i<5)text(i===4?'Zwei Minuszeichen':'Vier positive Terme',360,760,30,i===4?d:a)
  if(i===5){
    line(72,677,648,677,sub,2)
    layer(h,()=>math('2eᵃ⁺ᵇ + 2e⁻ᵃ⁻ᵇ',360,745,48,white))
  }
}

function saettigung({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot}){
  grid()
  const h=ramp(u,.02,.62),mid=Math.log(3),g=x=>12/(1+3*Math.exp(-x)),rate=y=>y*(1-y/12)
  if(i===3||i===4){
    let y=i===3?lerp(.05,11.96,h):lerp(11.96,6,h)
    const p=(v,w)=>[115+41*v,714-91*w]
    arrow(93,714,651,714,sub,2,12);arrow(115,750,115,365,sub,2,12)
    math('g′',85,353,34,white);math('g',638,751,30,white)
    plot(v=>p(v,rate(v)),0,12,105,a,6,1,true)
    line(...p(6,0),...p(6,3),sub,2,[7,6]);line(...p(0,3),...p(6,3),sub,2,[7,6])
    for(const n of [0,6,12])math(n,p(n,0)[0],749,30,sub)
    math('3',85,441,30,d)
    line(...p(y,0),...p(y,rate(y)),b,3,[7,6])
    mark(...p(y,rate(y)),d,10)
    math('g = '+num(y,1)+'      g′ = '+num(rate(y),2),360,304,33,d)
    if(i===4)math('3 − (g − 6)² / 12',360,806,32,white)
    return
  }
  const p=(v,w)=>[270+58*v,752-w*31]
  const x=i<2?lerp(-3.1,6.45,h):i===2?lerp(-1.8,4.35,h):i===5?lerp(-1.8,mid,h):mid
  const y=g(x)
  arrow(65,752,661,752,sub,2,12);arrow(270,780,270,312,sub,2,12)
  math('t',650,786,29,white);math('g',239,310,30,white)
  line(65,380,657,380,b,3,[9,8]);math('12',96,346,35,b)
  plot(v=>p(v,g(v)),-3.1,6.45,150,a,6,i===0?h:1,true)
  const [X,Y]=p(x,y)
  if(i>=2){
    let m=rate(y)
    clip(65,300,594,485,()=>line(...p(x-1.6,y-1.6*m),...p(x+1.6,y+1.6*m),d,5))
    math('g′ = '+num(m,2),501,301,37,d)
  }
  if(i>=5){
    line(X,Y,X,752,b,3,[7,6]);line(120,Y,X,Y,b,3,[7,6])
    math(num(y,1),90,Y,31,b)
    if(i===6)math('ln 3',X,791,30,b)
  }
  mark(X,Y,d,9)
}
module.exports={faktor,diskriminante,cosnull,cosh,saettigung}
