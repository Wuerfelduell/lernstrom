const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
// The circles are a shell model for counting electrons, not trajectories.
function ion({i,t,u,age,axis,arc,mark,dot,box,line,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
  let sodium=i<=3,x=317,y=543
  const p=sodium?11:17,delta=i===1?ramp(u,.48,.9):i===4?1-ramp(u,.43,.85):i===0||i===5?0:1
  const extra=i===0||i===1||i>=4,active=delta<.55
  const shells=[2,8,sodium?0:7],r=[95,154,215]
  for(let k=0;k<3;k++){
    arc(x,y,r[k],0,tau,sub+'7d',2,false,[6,6])
    const count=shells[k]
    for(let n=0;n<count;n++){
      const angle=k===2?(n+1)*tau/8:t*(k?.14:-.21)+n*tau/count+.25
      mark(x+r[k]*Math.cos(angle),y+r[k]*Math.sin(angle),a,11)
    }
  }
  dot(x,y,62,b+'33')
  arc(x,y,62,0,tau,b+'ad',3)
  math(p+' p⁺',x,y,34,b)
  if(extra){
    const from=x+r[2],to=640
    line(from+14,y,to-13,y,a+'88',3,[4,7])
    const pos=lerp(from,to,delta)
    mark(pos,y,d,12)
    math('e⁻',pos,y-42,31,d)
  }
  let electrons=sodium?(extra&&active?11:10):(active?18:17)
  const name=sodium?electrons===10?'Na⁺':'Na':electrons===18?'Cl⁻':'Cl'
  badge(name,564,342,d,32)
  badge(p+' Protonen',196,805,b,23)
  badge(electrons+' Elektronen',506,805,a,23)
}
function swot({i,t,u,age,grid,arc,mark,dot,box,line,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
  grid()
  // Positive/negative columns, internal/external rows. New evidence is
  // written into the matching field, then a measure links two fields.
  const cards=[['Stärke','Sofortservice',a,2],['Schwäche','Teile fehlen',d,3],['Chance','Neuer Radweg',b,1],['Risiko','Konkurrenz',d,4]]
  const centers=[237,517],heights=[456,652]
  for(let k=0;k<2;k++){
    text(k?'UNGÜNSTIG':'GÜNSTIG',centers[k],331,23,k?d:a,'center','mono')
    const yy=heights[k]
    for(let j=0;j<5;j++)text((k?'AUSSEN':'INNEN')[j],59,yy-48+24*j,18,sub,'center','mono')
    if(k)text('N',59,yy+72,18,sub,'center','mono')
  }
  for(const [k,[name,value,col,step]] of cards.entries()){
    const X=centers[k%2],Y=heights[Math.floor(k/2)]
    const selected=i===step||i===5&&k%2===0
    const reveal=i===step?ramp(u,.1,.65):i>step?1:0
    box(X-129,Y-85,258,170,22,selected?col+'23':'#101829',selected?col:sub+'42',selected?4:2)
    text(name,X,Y-29,33,selected?col:white,'center','display',700,232)
    layer(reveal,()=>text(value,X,Y+32+16*(1-reveal),27,col,'center','body',600,230))
    if(i===step)line(X-94,Y+60,X-94+188*reveal,Y+60,col,4)
  }
  if(i===0)badge('NEUER RADWEG  ?',360,798,b)
  if(i===5){
    arrow(237,510,237,587,white,5,14,ease(age))
    layer(ramp(u,.24,.63),()=>badge('Radweg → Sofortservice',360,800,a,25))
  }
}
module.exports={ion,swot}
