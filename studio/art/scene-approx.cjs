const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function taylor({i,t,u,age,clip,plot,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d}){
  const px=x=>283+x*146,py=y=>749-54*y,P=(x,y)=>[px(x),py(y)]
  for(let k=-1;k<=2;k++){
    line(px(k),300,px(k),792,sub+'38',1)
    math(num(k),px(k),792,26,sub)
  }
  for(let k of [1,3,5,7]){
    line(70,py(k),639,py(k),sub+'38',1)
    math(num(k),56,py(k),25,sub)
  }
  arrow(66,py(0),662,py(0),sub,2,12)
  arrow(px(0),784,px(0),290,sub,2,12)
  const T=x=>1+x+x*x/2
  const p=i===0?ramp(u,.03,.76):1
  const line1=i>=3?1:i===2?ramp(u,.08,.82):0
  const curve=i>=5?1:i===4?ramp(u,.08,.81):0
  clip(76,296,575,498,()=>{
    plot(x=>P(x,Math.exp(x)),-1.47,2.1,130,a,7,p,true)
    if(i>0)plot(x=>P(x,1+x*line1+x*x*curve/2),-1.42,2.36,134,b,6,i===1?ramp(u,0,.7):1,true)
  })
  mark(...P(0,1),white,7)
  badge('eˣ',141,353,a,31)
  if(i>=1)badge(i===1?'1':i<4?'1 + x':'1 + x + x²/2',162,429,b,23)
  if(i===3)badge('f″(0) = 1',439,348,d,25)
  if(i>=5){
    const x=i===5?.2:.2+1.8*ramp(u,.02,.7)
    const real=Math.exp(x),approx=T(x)
    line(...P(x,0),...P(x,real),sub,2,[7,7])
    line(...P(x,real),...P(x,approx),d,6)
    mark(...P(x,approx),b,7);mark(...P(x,real),a,6)
    badge('x = '+num(x,2),409,324,d,25)
    badge('Δ ≈ '+num(real-approx,i===5?4:3),409,397,d,23)
  }
}
function spat({i,t,u,age,clip,plot,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d,pathLine}){
  grid()
  const O=[301,649],va=[-90,76],vb=[244,39]
  const angle=i===1?ramp(u,.04,.57):1
  const vc=[(va[0]/2+vb[0]/3)*angle, (va[1]/2+vb[1]/3-261)*angle]
  const P=(x,y,z)=>[O[0]+x*va[0]+y*vb[0]+z*vc[0],O[1]+x*va[1]+y*vb[1]+z*vc[1]]
  const face=z=>[[0,0],[1,0],[1,1],[0,1]].map(([x,y])=>P(x,y,z))
  pathLine(face(0),a,3,[],true,a+'43')
  if(i>0){
    for(let k=0;k<4;k++)line(...face(0)[k],...face(1)[k],sub+'ad',3,k===0?[5,9]:[])
    pathLine([P(1,0,0),P(1,1,0),P(1,1,1),P(1,0,1)],b,2,[],true,b+'29')
    pathLine([P(1,1,0),P(0,1,0),P(0,1,1),P(1,1,1)],a,2,[],true,a+'27')
    pathLine(face(1),a,3,[],true,a+'1b')
    arrow(...O,...P(0,0,1),d,7)
    if(i===1){
      const X=621,Y=688
      line(...P(0,1,1),X,Y-261*angle,sub,2,[5,6])
      line(...P(0,1,0),X,Y,sub,2,[5,6])
      arrow(X,Y,X,Y-261*angle,d,4,12)
      badge('4',650,576,d,26)
    }else math('c',280,532,36,d)
  }
  arrow(...O,...P(1,0,0),a,7);arrow(...O,...P(0,1,0),b,7)
  math('a',196,654,37,a)
  math('b',476,663,37,b)
  if(i===0){badge('2 × 3',349,501,a,35);return}
  if(i===1)return
  const x0=65,y0=306
  box(x0,y0,188,198,20,'#0c182b',sub+'75',2)
  const swap=i===2?0:i===3?ramp(u,.03,.44):i===6?1-ramp(u,.12,.65):1
  const row=(str,y,col)=>text(str,159,y,33,col,'center','mono',500)
  row('2 0 0',345+59*swap,a)
  row('0 3 0',404-59*swap,b)
  row('1 1 4',463,d)
  if(i<=3)badge(swap<.5?'det = 24':'det = −24',477,338,i===3?d:a,27)
  else badge('V = 24',470,338,a,32)
  if(i>=5)badge('vol[u_, v_, w_]',484,800,b,22)
}
module.exports={taylor,spat}
