const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
// Project a slowly rotating cubic lattice. Corners are shared by eight cells,
// faces by two. Orthographic projection keeps parallel cell edges parallel.
function gitter({i,t,u,age,grid,arc,dot,at,text,math,badge,line,pathLine,layer,radial,c,white,sub,ink,a,b,d}){
  const turn=.56+.47*Math.sin(t*.36),pitch=.38+.1*Math.sin(t*.29)
  const cell=i===1?138:i===3?196:240
  const corners=Array.from({length:8},(_,k)=>[k&1,(k>>1)&1,(k>>2)&1])
  const faces=[[1,.5,.5],[.5,1,.5],[.5,.5,1],[0,.5,.5],[.5,0,.5],[.5,.5,0]]
  const xyz=([x,y,z])=>{
    let X=x*Math.cos(turn)-y*Math.sin(turn),Z=x*Math.sin(turn)+y*Math.cos(turn)
    return [360+cell*X,539+cell*(Z*Math.sin(pitch)-z*Math.cos(pitch)),Z*Math.cos(pitch)+z*Math.sin(pitch)]
  }
  const pos=(p,o=[-.5,-.5,-.5])=>xyz(p.map((x,k)=>x+o[k]))
  function cellLines(offset,col,weight=2){
    for(let k=0;k<8;k++)for(let axis of [1,2,4])if(!(axis&k)){
      let [x,y]=pos(corners[k],offset),[X,Y]=pos(corners[k+axis],offset)
      line(x,y,X,Y,col,weight)
    }
  }
  function sphere([x,y,z],r,col){
    const glow=c.createRadialGradient(x-.35*r,y-.5*r,r*.03,x,y,r)
    glow.addColorStop(0,white);glow.addColorStop(.24,col);glow.addColorStop(.78,col+'bb');glow.addColorStop(1,'#18273c')
    dot(x,y,r,glow);arc(x,y,r,0,tau,col,1.8)
  }
  if(i===1){
    const gap=.32*Math.sin(pi*u)
    corners.forEach((v,k)=>{
      const offset=v.map(q=>(q?1:-1)*(.5+gap)-.5)
      layer(.5+.5*sat(u*9-k),()=>cellLines(offset,k===7?a:sub+'82',k===7?4:2))
    })
    sphere(xyz([0,0,0]),22,a)
    badge('8 Zellen',360,800,a,26)
  }else if(i===3){
    for(let sign of [-1,1]){
      const gap=.34*Math.sin(pi*u)
      const off=[sign*(.5+gap)-.5,-.5,-.5]
      cellLines(off,sign>0?a:b,3)
    }
    const p0=[[0,-.5,-.5],[0,.5,-.5],[0,.5,.5],[0,-.5,.5]]
    pathLine(p0.map(p=>xyz(p).slice(0,2)),d,4,[],true,d+'36')
    sphere(xyz([0,0,0]),27,d)
    badge('2 Zellen',360,800,d,26)
  }else{
    cellLines(undefined,sub+'bb',3)
    const atoms=[...corners,...faces].map((p,k)=>({P:pos(p),corner:k<8,n:k<8?k:k-8})).sort((m,n)=>m.P[2]-n.P[2])
    for(const m of atoms){
      const on=(i===0||i===5)||(i===2&&m.corner)||(i===4&&!m.corner)
      const lit=i===2||i===4?sat(1+u*(m.corner?10:8)-m.n):1
      layer(on?.32+.68*lit:.09,()=>sphere(m.P,(m.corner?19:23)+3*lit,m.corner?a:d))
    }
    const n=i===2?Math.min(8,Math.floor(u*10)+1):Math.min(6,Math.floor(8*u)+1)
    if(i===2)badge(n+' / 8',360,800,a,25)
    else if(i===4)badge(n+' / 2',360,800,d,25)
    else{badge('8 Ecken',208,800,a,23);badge('6 Flächen',504,800,d,23)}
  }
}
function hebel({i,t,u,age,grid,arc,at,dot,box,line,text,math,mark,badge,layer,arrow,white,sub,ink,a,b,d}){
  grid()
  let r=i<=2?.8:i===3?.8-.4*ramp(u,.08,.75):.4
  let angle=i===0?-.3*ramp(u,.05,.79):-.3
  let alpha=i<4?pi/2:i===4?pi/2+pi/2*ramp(u,.08,.82):pi
  const x=127,y=656,k=485,p=r*k,fx=Math.cos(alpha),fy=-Math.sin(alpha)
  const L=205,dx=p*fy*fy,dy=-p*fx*fy
  const dist=r*Math.sin(alpha)
  const top=(l,v)=>[x+l*Math.cos(angle)-v*Math.sin(angle),y+l*Math.sin(angle)+v*Math.cos(angle)]
  arc(x,y,437,angle,0,sub+'75',2,false,[6,9])
  line(65,y,646,y,sub+'5a',3,[5,10])
  box(54,y-36,71,72,5,'#48556a',sub+'aa',2)
  box(566,y-36,85,72,5,'#48556a',sub+'aa',2)
  at(x,y,()=>{
    box(0,-14,436,28,5,'#6a5741',a,3)
    box(364,10,48,13,6,'#e1ba7d',a,2)
    if(i>=2){
      line(p-215*fx,-215*fy,p+240*fx,240*fy,b+'b8',3,[7,9])
      if(dist>.015){
        line(0,0,dx,dy,d,6)
        dot(dx,dy,6,d)
      }
    }
    arrow(p,0,p+L*fx,L*fy,b,9,24,i===0?ease(age):1)
    mark(p,0,b,7);mark(0,0,a,10)
  },angle)
  if(i===0){badge('Scharnier',165,736,a);badge('Griff',555,464,b)}
  else{
    const [X,Y]=top(p+L*fx,L*fy)
    badge('10 N',Math.max(125,X-42),Math.max(302,Y-48),b,25)
    const cm=Math.round(dist*100)
    badge('d = '+num(cm/100,2)+' m',264,765,d,25)
    badge('M = '+num(cm/10,1)+' Nm',541,765,a,25)
    if(i>=4)text('Wirkungslinie',360,330,28,sub)
  }
}
module.exports={gitter,hebel}
