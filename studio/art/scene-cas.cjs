const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function pistelle({i,u,t,age,intro,grid,arrow,mark,line,text,math,badge,box,pathLine,layer,white,sub,ink,a,b,d}){
  grid()
  let s='3141592',px=k=>115+81*k,
    focus=i===0?Math.floor(ramp(u,.18,.83)*6):i===1?-1:i===2?0:i===3?Math.round(ramp(u,.2,.77)*6):u<.52?6:5
  const label=i===0?'π':i===1?'RealDigits[Pi, 10, 7]':i===2?'{{3,1,4,1,5,9,2},1}':'[[1, 7]]'
  text(label,360,360,i===0?90:40,white,'center',i===0?'math':'mono')
  if(i===2){
    line(149,398,493,398,a,5);line(553,398,572,398,d,5)
  }
  for(let k=0;k<s.length;k++){
    const X=px(k),Y=553,active=k===focus,col=active?(i===4&&k===5?d:a):sub
    const n=i===1?sat(9*ramp(u,0,.85)-k):1
    layer(n,()=>{
      box(X-33,Y-49,66,98,15,active?col+'2a':'#0b1528',active?col:sub+'42',2)
      text(s[k],X,Y,54,active?col:white,'center','mono',500)
      text(i===0?(k||''):String(k+1),X,Y-90,25,col,'center','mono',500)
      if(active&&i!==2)arrow(X,Y+117,X,Y+61,col,4,12)
    })
  }
  if(i<3){
    math(',',px(0)+40,579,47,d)
    if(i===2){
      line(156,613,156,705,d,2,[5,6])
      badge('1 Vorkommastelle',326,714,d,25)
    }else badge(i===0?'Nachkommastellen':'7 Ziffern',360,735,d)
  }else if(i===3)badge('Position '+(focus+1)+' in Liste 1',360,746,a)
  else{
    badge('[[1, 7]]  →  2',205,737,a)
    layer(ramp(u,.48,.69),()=>badge('[[1, 6]]  →  9',514,737,d))
  }
}
function ungleichung({i,u,t,age,intro,grid,arrow,mark,line,text,math,badge,box,pathLine,layer,arc,dot,white,sub,ink,a,b,d}){
  grid()
  const color=['#66e9be','#ff958b','#66e9be'],px=j=>270+j*90
  const X=[88,270,450,632],focus=i<3?0:i===3?1:i===4?2:3
  const symbol=(s,x,y,clr)=>text(s,x,y,40,clr,'center','mono')
  if(i<2){
    const t=i===0?ramp(u,.49,.8):1
    math(i===0?'x − 2':'−1 − 2',360,380,57)
    line(245,433,475,433,white,3)
    math(i===0?'x':'−1',360,475,57)
    layer(i===1?ramp(u,.35,.68):0,()=>badge('= +3',564,433,color[0],32))
    layer(t,()=>badge('x = −1',181,578,d))
  }else{
    for(let k=0;k<3;k++){
      const left=X[k],w=X[k+1]-left,mid=left+w/2,col=color[k]
      const visible=k<=focus
      box(left+6,333,w-12,237,17,visible?col+'15':ink,visible?col+'76':sub+'3d',2)
      if(visible)layer(k===focus?intro:1,()=>{
        symbol(k===2?'+':'−',mid,385,white);symbol(k===0?'−':'+',mid,461,white)
        line(mid-37,422,mid+37,422,sub,3)
        symbol(k===1?'−':'+',mid,526,col)
      })
      else math('?',mid,443,46,sub)
    }
    text('Zähler  /  Nenner',360,298,23,sub,'center','mono')
  }
  const y=653
  arrow(54,y,660,y,sub,3,14)
  for(let k=-2;k<=4;k++){
    const x=px(k)
    line(x,y-10,x,y+10,sub,2)
    math(num(k),x,y+43,31,k===0||k===2?white:sub)
  }
  if(i>=2){
    for(let k=0;k<3;k++){
      if(k>focus)break
      if(k===1&&focus>1)continue
      const j=k===focus?ramp(u,.02,.56):1
      line(X[k],y,lerp(X[k],X[k+1],j),y,color[k],9)
    }
    for(let k of [0,2]){dot(px(k),y,12,ink);arc(px(k),y,12,0,tau,d,4)}
    if(i>=5){arrow(96,y,53,y,color[0],7,17);arrow(625,y,658,y,color[2],7,17)}
  }else layer(i===1?1:ramp(u,.52,.7),()=>mark(px(-1),y,d,9))
  const msg=['x = −1','−3 / (−1) > 0','0 ist ausgeschlossen','negativer Bruch','2 ist ausgeschlossen','x < 0  oder  x > 2']
  if(i>0)badge(msg[i],360,787,i===3?color[1]:a,26)
}
module.exports={pistelle,ungleichung}
