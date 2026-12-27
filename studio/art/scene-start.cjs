const {tau,pi,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function drehung({a,b,d,c,white,sub,t,u,i,age,axis,mark,dot,arc,arrow,line,math,layer,badge,text}){
  const P=axis(360,562,60,60,4.7,4.2,['Re','Im'])
  let r=Math.sqrt(13), start=Math.atan2(2,3)
  let rotation=i<1 ? .17*(1-Math.cos(t*2.35)) : i===1 ? ramp(u,0,.49)*(1-ramp(u,.55,.98)) : i<=3?0:i===4?ramp(u,.32,.88):1
  const theta=start+rotation*pi/2
  const x=r*Math.cos(theta),y=r*Math.sin(theta)
  arc(360,562,r*60,0,tau,b+'62',2,false,[6,9])
  const [X,Y]=P(x,y)
  const [ox,oy]=P(3,2)
  if(i>=4 || rotation>.005){
    layer(.56,()=>arrow(360,562,ox,oy,b,5,14))
    arc(360,562,r*60,-start,-theta,d,6,true)
    if(rotation>.35)math(Math.round(rotation*90)+'°',391,478,31,d)
  }
  if(i===2 || i>=5){
    const moving=i===2?ramp(u,0,.36):1
    line(...P(0,0),...P(x*moving,0),d,5)
    line(...P(x,0),...P(x,y*(i===2?ramp(u,.38,.72):1)),b,4,[8,7])
    math(i===2?'3':'−2',360+30*x,593,30,d)
    math(i===2?'2':'3',X+(x>0?24:-24),562-30*y,32,b)
  }
  arrow(360,562,X,Y,a,8,22)
  mark(360,562,b,6)
  dot(X,Y,7,a,true)
  const lx=Math.max(138,Math.min(581,X+(x>0?12:-12))),ly=Math.max(299,Y-48)
  if(i===0 && rotation>.04 || i===1 && rotation>.05)badge('· i',lx,ly,a)
  else if(i!==4||rotation>.99||rotation<.02)badge(rotation>.95?'−2 + 3i':'3 + 2i',lx,ly,a)
  if(i>=6) {
    const next=theta+.37*ramp(u,.54,.91)
    arc(360,562,r*60,-theta,-next,d,3,true,[6,7])
    layer(ramp(u,.47,.76),()=>math('?',...P(-3.43,1.58),45,d))
  }
}
function gauss({t,i,u,a,b,d,white,sub,ink,grid,box,text,math,line,layer,arrow,mark}){
  grid()
  // Keep the entire pivot operation visible, including the right hand side.
  const row=(y,label,expr,rhs,col,emph=false)=>{
    box(75,y-49,570,98,25,'#101928fa',col+(emph?'be':'4b'),emph?3:2)
    text(label,120,y,23,col,'center','mono',500)
    line(164,y-24,164,y+24,'#64798b88',2)
    math(expr,314,y,46,white,253);math('=',467,y,39,sub);math(rhs,557,y,48,col)
  }
  const doubled=i>2||i===2&&u>.56
  const swapped=i===4||i===3&&u>.88
  row(swapped?525:388,doubled?'2 I':'I',doubled?'2x + 2y':'x + y',doubled?'14':'7',a,i===2)
  if(i===0) {
    const k=1+Math.min(4,Math.floor(5*u))
    math(k+'  +  '+(7-k)+'  =  7',360,533,52,b)
    for(let n=0;n<7;n++)mark(144+n*72,673,n<k?a:b,20)
  } else {
    row(swapped?388:525,'II','2x + y','11',b,i===1)
    if(i===1){
      let x=2+2*ramp(u,.21,.9),y=7-x
      const w=46*x
      box(105,664,w,48,9,a);box(109+w,664,w,48,9,a)
      box(113+2*w,664,y*46,48,9,b)
      text('x',105+w/2,688,28,ink);text('x',109+1.5*w,688,28,ink)
      text('y',113+2*w+23*y,688,28,ink)
    }
    if(i>=2&&i<=4){
      const frac=i===2?ramp(u,.08,.56):1
      line(85,614,85+470*frac,614,sub,3,[9,8])
      if(i===2)text('× 2',595,615,34,a,'center','mono',500)
      if(swapped)math('−',49,525,44,d)
      if(i===4){
        layer(ramp(u,.1,.33),()=>{
          line(232,410,306,367,d,4);line(215,547,284,504,d,4)
        })
        layer(ramp(u,.33,.62),()=>row(721,'III','−y','−3',d,true))
      } else {
        const q=['2x','2y','14']
        q.forEach((v,j)=>layer(ramp(i===2?u:.99,j*.14,.38+j*.14),()=>math(v,180+180*j,720,47,d)))
      }
    }
    if(i>=5) {
      row(718,'✓',i===5?'7 − 3':'8 + 3',i===5?'4':'11',d,true)
      if(i===6){layer(.88,()=>{line(90,605,90+538*ramp(u,0,.6),605,b,5)})}
    }
  }
}
function amplitude({i,t,u,a,b,d,sub,white,ink,grid,line,text,math,arrow,dot,arc,badge,layer,mark,plot,pathLine}){
  grid()
  if(i===3||i===4){
    let f=i===3?ramp(u,.04,.48):1,g=i===3?ramp(u,.44,.78):1
    const x=181,y=751,z=478,h=355
    pathLine([[x,y],[z,y],[z,h]],b+'55',1,[],true,a+'0a')
    arrow(x,y,z,y,a,7,18,Math.min(f*2,1))
    arrow(z,y,z,h,b,7,18,Math.max(f*2-1,0))
    pathLine([[z-27,y],[z-27,y-27],[z,y-27]],sub,2)
    arrow(x,y,z,h,d,8,22,g)
    math('3',336,792,45,a);math('4',526,569,45,b)
    layer(g,()=>badge(i===4?'5':'A',282,525,d,30))
    if(i===4)layer(ramp(u,.03,.35),()=>badge('9 + 16 = 25',305,337,a))
    return
  }
  const x0=69,dx=582,fy=562,sy=39
  const X=w=>x0+(w+pi/2)*dx/(2.5*pi)
  const Y=y=>fy-sy*y
  const w0=-pi/2,w1=2*pi
  for(let y=-5;y<=5;y++)line(x0,Y(y),651,Y(y),y===0?'#99b3ce':'#a6bfec20',y===0?2:1)
  const funcs=[Math.sin,Math.cos], wave=[w=>3*funcs[0](w),w=>4*funcs[1](w),w=>3*Math.sin(w)+4*Math.cos(w)]
  const cols=[a,b,d],v=i===2?-.6+1.2*ramp(u,.06,.65):w0+(w1-w0)*(t/5.6%1)
  for(let j=0;j<3;j++){
    if(j===2&&i!==5)continue
    layer(i===5&&j<2?.36:1,()=>{
      plot(w=>[X(w),Y(wave[j](w))],w0,w1,165,cols[j],j===2?8:5,i===5&&j===2?ramp(u,0,.47):1,true)
      if(j<2||u>.47)mark(X(v),Y(wave[j](v)),cols[j],7)
    })
  }
  if(i===1){
    const lo=X(0),hi=X(pi/2)
    for(const x of [lo,hi])line(x,343,x,fy,sub,2,[6,7])
    arrow(lo,333,hi,333,d,3,14);arrow(hi,333,lo,333,d,3,14)
    math('π/2',(lo+hi)/2,301,33,d)
  } else if(i===2){
    line(X(0),328,X(0),760,sub,2,[7,9]);badge('4',X(0),351,b);mark(X(0),Y(0),a)
  } else if(i===5){
    for(let k of [-5,5])line(x0,Y(k),650,Y(k),d,2,[7,8])
    badge('+5',584,337,d);badge('−5',122,790,d)
  }
  if(i!==5){badge('3 sin(t)',210,795,a);badge('4 cos(t)',510,795,b)}
}
module.exports={drehung,gauss,amplitude}
