const {tau,pi,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function tangente({i,t,u,a,b,d,white,sub,grid,axis,mark,line,math,plot,badge,layer,clip,arc}){
  // Asymmetric axes to leave room for the tall, rising branch.
  const P=(x,y)=>[220+x*111,752-y*43]
  for(let k=-1;k<=4;k++)line(...P(k,-1),...P(k,10.15),'#cee1ff23',1)
  for(let y=0;y<=10;y++)line(75,P(0,y)[1],665,P(0,y)[1],'#cee1ff23',1)
  line(75,752,670,752,sub,2);line(220,805,220,299,sub,2)
  for(let k of [1,2,3])math(k,P(k,0)[0],787,27,sub)
  for(let k of [1,5,9])math(k,199,P(0,k)[1],24,sub)
  let h=i===0?2-1.42*ramp(u,0,.98):i<=2?2:i===3?2-1.15*ramp(u,0,.87):i<6?.85:.85*(1-ramp(u,.02,.56))
  const q=1+h,m=2+h,ym=q*q
  clip(74,303,594,507,()=>{
    plot(x=>P(x,x*x),-1.4,3.3,100,a,6,1,true)
    if(i===2||i===3){
      line(...P(1,1),...P(q,1),d,4,[8,5]);line(...P(q,1),...P(q,ym),d,4,[8,5])
      math(i===2?'2':'h',P(1+h/2,1)[0],735,32,d)
      if(i===2)math('8',P(q,1)[0]+28,P(0,5)[1],34,d)
    }
    line(...P(-1.35,1-2.35*m),...P(4,1+3*m),b,5)
    mark(...P(1,1),d,9);if(h>.05)mark(...P(q,ym),b,8)
    if(i===6&&u>.55){
      const neg=-1*(1-ramp(u,.57,.97))
      line(...P(-1,1-2*(2+neg)),...P(4,1+3*(2+neg)),d,4,[9,8])
      mark(...P(1+neg,(1+neg)**2),d,7)
    }
  })
  math('P',303,673,33,d)
  if(h>.3)math('Q',P(q,ym)[0]+32,P(q,ym)[1]-17,34,b)
  badge('m = '+num(m,2),364,360,b)
}
function gleichheit({i,u,t,a,b,d,white,sub,ink,text,line,grid,box,layer,dot,mark,arrow}){
  grid()
  box(58,326,604,462,28,'#0e1524','#6688ae66')
  ;[0,1,2].forEach(k=>dot(102+k*26,367,6,[d,b,a][k]))
  text('Mathematica',625,368,21,sub,'right','mono')
  line(60,405,659,405,'#4e648a77',2)
  const rx=['x = 3','x + 4','Clear[x]','2 x + 1 == 7','Solve[2 x + 1 == 7, x]','Solve[2 x + 1 == 7, x]','2 * 3 + 1']
  const result=['3','7','x','2 x + 1 == 7','{{x → 3}}','{{x → 3}}','7']
  const q=rx[i], typed=i===5?1:ramp(u,.04,.5), k=Math.round(q.length*typed),size=q.length>15?35:43
  text('In['+(i+1)+']',95,454,21,a,'left','mono')
  text(q.slice(0,k),95,518,size,white,'left','mono',500,542)
  if(typed<1||Math.floor(t*2)%2===0)line(96+k*size*.6,496,96+k*size*.6,536,d,3)
  if(i===0||i===3||i===4){
    const left=95+q.indexOf('=')*size*.6
    layer(ramp(u,.33,.51),()=>line(left,554,left+size*.6*(i===0?1:2),554,d,5))
  }
  layer(i===5?1:ramp(u,.48,.65),()=>{
    text(i===2?'x ist wieder frei':'Out['+(i+1)+']',95,622,21,b,'left','mono')
    text(result[i],96,696,49,b,'left','mono',500,517)
    if(i===5)arrow(540,698,390,698,d,6,17,ramp(u,.2,.6))
  })
}
function polstelle({i,u,t,a,b,d,sub,ink,white,axis,clip,plot,line,math,text,arc,dot,mark,badge,layer}){
  const P=axis(301,605,75,60,3.1,3.7)
  const x=P(1,0)[0],y=P(0,2)[1]
  if(i<5){
    clip(66,298,585,535,()=>plot(z=>P(z,z+1),-3.1,3.12,160,a,7,1,true))
    if(i===1||i===3||i===4){
      line(x,605,x,y,d,3,[7,7]);line(301,y,x,y,d,3,[7,7])
      if(i===4) {
        const h=1.6*(1-ramp(u,0,.92))+.13
        for(let v of [-h,h])mark(...P(1+v,2+v),b,7)
      }
    }
    dot(x,y,11,ink);arc(x,y,12,0,tau,d,4)
    arc(x,y,18+5*Math.sin(3*t),0,tau,d+'66',2)
    if(i===2)badge('(x − 1)(x + 1)',263,337,a)
    else badge(i===1?'x ≠ 1':'(1, 2)',503,479,d)
  }else{
    line(x,336,x,825,d,3,[9,8])
    clip(68,317,543,513,()=>{
      for(let k of [-1,1]){
        plot(z=>P(1+k*z,1/(k*z)),k<0?4.1:2.1,.18,165,a,6,1,true)
        mark(...P(1+k*(1.9-ramp(u,.1,.97)*1.6),1/(k*(1.9-ramp(u,.1,.97)*1.6))),b)
      }
    })
    badge('x = 1',256,334,d)
  }
  math('1',x,643,28,d);math('2',278,y,28,sub)
}
module.exports={tangente,gleichheit,polstelle}
