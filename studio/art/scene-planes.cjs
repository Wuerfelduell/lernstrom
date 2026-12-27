const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function schnitt({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark}){
 grid()
 const planes=[
  [[1,4,0],[4,1,0],[4,1,4],[1,4,4]],
  [[0,0,4],[4,0,4],[4,4,0],[0,4,0]],
  [[0,0,3],[3,0,0],[3,4,0],[0,4,3]]
 ]
 const cols=[a,b,d]
 if(i===0||i===1||i===4){
  const turn=.38+.66*Math.sin(.28*t),tilt=.42
  const P=(x,y,z)=>{
    const U=(x-2)*Math.cos(turn)-(y-2)*Math.sin(turn),V=(x-2)*Math.sin(turn)+(y-2)*Math.cos(turn)
    return [360+76*U,535+76*(V*Math.sin(tilt)-(z-2)*Math.cos(tilt))]
  }
  for(const z of [0,4]){
   pathLine([[0,0],[4,0],[4,4],[0,4]].map(([x,y])=>P(x,y,z)),sub+'85',2,[5,6],true)
   for(const y of [0,4])line(...P(z,y,0),...P(z,y,4),sub+'85',2,[5,6])
  }
  for(const [j,ps] of planes.entries()){
    const color=cols[j]
    layer(ramp(t,[.01,1.3,4.4][j],[1.2,2.4,6.6][j]),()=>pathLine(ps.map(p=>P(...p)),color,3,[],true,color+'48'))
  }
  layer(ramp(t,2.3,3.8),()=>line(...P(1,4,0),...P(4,1,3),white,5))
  if(i>=1)layer(ramp(t,7,9),()=>mark(...P(2,3,1),d,13))
  if(i===4)badge('{2, 3, 1}',360,810,d,29)
  else badge(i===0?'2 Ebenen  →  Gerade':'3 Ebenen  →  Punkt',360,810,i===0?a:d)
 }else{
  const right=i>2
  for(const [k,s] of ['x','y','z','b'].entries())text(s,154+132*k,349,32,sub,'center','mono')
  for(const [j,row] of [[1,1,0,5],[0,1,1,4],[1,0,1,3]].entries()){
    const Y=456+111*j,c=cols[j]
    box(86,Y-44,546,88,16,c+'11',c+'96',2)
    if(i===5)math(['2 + 3 + 0','0 + 3 + 1','2 + 0 + 1'][j],283,Y,40,c)
    else for(const [k,s] of row.slice(0,3).entries()){
      layer(ramp(t,11.4+j*1.52+k*.37,12.1+j*1.52+k*.37),()=>math(s,154+132*k,Y,44,c))
    }
    if(right)layer(ramp(t,17.8+j,18.75+j),()=>math(row[3],550,Y,44,c))
  }
  line(484,405,484,729,sub,3)
  badge(i===2?'Matrix a':i===3?'Rechte Seite b':'Probe ergibt True',360,805,i===5?d:a)
 }
}
module.exports={schnitt}
