const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function binaer({i,u,t,age,intro,grid,box,line,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
  grid()
  const digits='101101',label=['4','2','1','½','¼','⅛']
  const order=[2,1,0,3,4,5]
  for(let k=0;k<6;k++){
    const X=105+95*k+(k>2?35:0),on=digits[k]==='1',tone=k<=2?a:b
    const reveal=i===0?0:i===1?(k<3?sat(u*4-order[k]):0):i===2?Number(k<3):i===3&&k>2?sat(u*5-k+3):1
    const active=i===0||k<3&&i<=2||k>2&&i>=3||i===5
    const lit=active&&on
    layer(reveal,()=>{
      math(label[k],X,370,50,active?tone:sub)
      if(active)arrow(X,411,X,453,tone,3,12)
    })
    box(X-41,470,82,107,14,lit?tone+'2e':'#101b2c',lit?tone:sub+'42',2)
    math(digits[k],X,525,59,lit?tone:sub)
    if(!on&&active&&i>1)line(X-27,555,X+26,493,d,4)
    if(on)layer(reveal&&i>=2&&k<3||i>=4?1:0,()=>math(label[k],X,640,41,tone))
  }
  math(',',360,566,81,d)
  const left=['101','← × 2','4 + 1 = 5','5','5','5'][i]
  const right=['101','÷ 2 →','?','½   ¼   ⅛','⅝ = 0,625','0,625'][i]
  badge(left,202,757,a,28);badge(right,516,757,b,28)
  if(i===5)math('+',360,757,47,d)
}
function sinus({i,u,t,age,intro,axis,grid,box,dot,arc,mark,line,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
  const O=[360,559],r=211,rad=pi/180
  axis(...O,r,r,1.37,1.12,['cos','sin'])
  const xy=(ang,f=1)=>[O[0]+Math.cos(ang*rad)*r*f,O[1]-Math.sin(ang*rad)*r*f]
  arc(...O,r,0,tau,sub,3)
  const m=xy(30),n=xy(150)
  if(i>0){
    const p=i===1?ramp(u,.08,.77):1
    line(91,m[1],91+535*p,m[1],d,4,[9,8])
    badge('½',100,m[1],d,29)
  }
  const main=i===0?30*ramp(u,.03,.65):30
  if(i!==1){
    arc(...O,81,0,-main*rad,a,5,true)
    arrow(...O,...xy(main),a,6,16)
    mark(...xy(main),a)
    badge('30°',560,404,a,27)
  }
  if(i>=3){
    const p=i===3?ramp(u,.12,.8):1
    const point=[lerp(m[0],n[0],p),m[1]]
    line(...O,...point,b,4,[7,7])
    mark(...point,b,10)
    if(p>.97){
      arrow(...O,...n,b,6)
      arc(...O,116,0,-150*rad,b,4,true)
      badge(i===3?'?':'150°',163,393,b,26)
    }
  }
  if(i===0)badge('arcsin(½) = 30°',360,763,a,24)
  if(i===4)badge('sin 30° = sin 150°',360,726,d,26)
  if(i===5){
    const angle=ramp(u,.04,.84)*360
    for(const [x,col] of [[30,a],[150,b]]){
      const p=xy(x+angle)
      mark(...p,col,9)
      line(...O,...p,col+'95',2)
    }
    badge('k ∈ ℤ',360,805,d,26)
  }
}
function logarithmus({i,u,t,age,intro,grid,arc,mark,dot,box,line,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
  grid()
  const px=x=>303+74*x,y=685
  arrow(60,y,667,y,sub,3,13)
  for(let k=-3;k<=4;k++){
    line(px(k),y-9,px(k),y+9,sub,2)
    math(num(k),px(k),y+43,31,sub)
  }
  if(i>=1){
    const k=i===1?ramp(u,.15,.65):1
    arrow(px(1),y,px(1)+278*k,y,a,10,17)
    dot(px(1),y,12,ink);arc(px(1),y,12,0,tau,a,4)
    badge('x > 1',510,795,a)
  }
  if(i===0||i===1){
    for(let k=0;k<2;k++){
      const X=192+332*k,col=k===0?b:a
      box(X-133,346,266,141,25,col+'14',col,2)
      math(k?'ln(x − 1)':'ln x',X,414,53,col)
      if(i===1)layer(ramp(u,.03+.2*k,.36+.2*k),()=>math(k?'x − 1 > 0':'x > 0',X,552,39,col))
    }
    math('+',358,413,37,white)
    if(i===0)badge('= ln 6',360,572,d,30)
  }else if(i===2||i===3){
    math(i===2?'ln x + ln(x − 1)':'x(x − 1) = 6',360,365,54,white)
    arrow(360,431,360,479,d,5,14,ramp(u,.06,.42))
    layer(ramp(u,.25,.58),()=>math(i===2?'ln[x · (x − 1)]':'x² − x − 6 = 0',360,547,55,a))
  }else{
    for(const [k,q] of [[3,'x − 3'],[-2,'x + 2']]){
      const x=px(k),col=i===4?white:k>0?a:d
      math(q+' = 0',x,361,42,col,188)
      layer(i===4?ramp(u,.11,.44):1,()=>{
        math('x = '+num(k),x,471,44,col)
        arrow(x,526,x,663,col,4,15)
        mark(x,y,col,9)
      })
    }
    if(i===5){
      line(71,521,231,421,d,6)
      badge('3 · 2 = 6',358,557,a,27)
    }
  }
}
module.exports={binaer,sinus,logarithmus}
