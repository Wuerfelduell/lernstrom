const {pi,tau,lerp,ease,ramp,sat,num}=require('./paint.cjs')
function atom({c,dot,arc,white,ink},x,y,r,col){
 if(r<.1)return
 c.save()
 const g=c.createRadialGradient(x-.32*r,y-.38*r,0,x-.2*r,y-.2*r,1.22*r)
 g.addColorStop(0,white);g.addColorStop(.24,col);g.addColorStop(.60,col);g.addColorStop(1,ink)
 c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 arc(x,y,r,0,tau,col,1.2)
 c.restore()
}
function innen(p){
 const {i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}=p
 grid()
 const f=ramp(u,.02,.61),turn=i===5?ramp(u,.02,.30):0,theta=lerp(.43+.075*Math.sin(t*.33),.185,turn),alpha=lerp(.35+.05*Math.sin(t*.23),.30,turn),r=127
 function P(x,y,z){
   let X=Math.cos(theta)*x+Math.sin(theta)*z,Z=Math.cos(theta)*z-Math.sin(theta)*x
   return [360+X*r,539-r*(Math.cos(alpha)*y-Math.sin(alpha)*Z),Math.cos(alpha)*Z+Math.sin(alpha)*y]
 }
 let pts=[]
 for(let x of [-1,1])for(let y of [-1,1])for(let z of [-1,1]){
    let k=pts.length
    const [X,Y,Z]=P(x,y,z)
    pts.push({k,X,Y,Z})
    for(const [xx,yy,zz] of [[1,y,z],[x,1,z],[x,y,1]]){
      if(xx===x&&yy===y&&zz===z)continue
      const [x2,y2,z2]=P(xx,yy,zz)
      line(X,Y,x2,y2,Z+z2>0?sub:sub+'82',3,Z+z2>0?[]:[7,7])
    }
 }
 let center=i===5?1-ramp(u,.05,.33):1
 pts.push({k:8,X:360,Y:539,Z:0})
 if(i===5)for(let k=0;k<6;k++){
   let coords=[0,0,0];coords[Math.floor(k/2)]=k%2?1:-1
   let [X,Y,Z]=P(...coords);pts.push({X,Y,Z,k:9+k})
 }
 for(const {k,X,Y,Z} of pts.sort((l,v)=>l.Z-v.Z)){
   let exterior=k<8,fc=k>8,visible=i===0?sat(f*10-k):1
   let light=i===1||i===2?exterior:i===3?k===8:true
   if(i===1)light=k===6
   if(i===2)visible=exterior?(f*8>=k?1:.29):.20
   let m=fc?ramp(u,.31,.52):k===8?center:1
   let rad=(exterior?21:fc?25:32)*m
   layer(visible*(light?1:.26),()=>{
     atom(p,X,Y,rad,fc?b:exterior?a:d)
     if((i===1&&k===6)||(i===3&&k===8))arc(X,Y,rad+9+4*Math.sin(t*4),0,tau,white,3)
   })
 }
 text(i===5?'Kubisch flächenzentriert':'Kubisch raumzentriert',360,291,26,i===5?b:a)
 math(['9 Positionen','Ein Eckplatz','8 · ⅛ = 1','+ 1 im Zentrum','1 + 1 = 2','1 + 6 · ½ = 4'][i],360,800,33,i===5?b:d)
}
function packung(p){
 const {i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine,at}=p
 grid()
 const f=ramp(u,.05,.67),center=[360,540]
 if(i<=3){
   const H=153,R=H/Math.SQRT2
   layer(i===0?f:1,()=>{
     for(let m of [-1,1])for(let n of [-1,1])atom(p,360+H*m,540+n*H,R,a)
     atom(p,...center,R,b)
   })
   box(360-H,540-H,2*H,2*H,0,ink+'24',white,3)
   if(i){
     line(207,387,207+306*f,387+306*f,d,6)
     if(i===1){math('a',359,351,35,white);math('a',166,540,35,white)}
     if(i>1){
       at(360,540,()=>{
         for(let j=0;j<=4;j++){
           let x=R*(j-2)
           dot(x,0,6,white)
           if(j<4){dot(x+R/2,-27,18,ink);math('r',x+R/2,-27,25,white)}
         }
       },pi/4)
     }
   }
 }else{
   if(i===4){
     text('Vier ganze Kugeln',360,313,32,a)
     for(let k=0;k<4;k++){
       let x=260+200*(k%2),y=440+200*Math.floor(k/2)
       atom(p,x,y,83*sat(f*4-k+.2),a)
     }
   }else{
     let m=pi/(3*Math.sqrt(2))
     arc(360,526,160,0,tau,sub+'47',51)
     arc(360,526,160,-pi/2,-pi/2+tau*m*f,b,51)
     math(num(m*f*100,1)+' %',360,526,55,white)
     text('Kugelvolumen',360,590,26,b)
   }
 }
}
function versetzung(p){
 const {i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}=p
 grid()
 const f=ramp(u,.04,.59)
 const loc=i<3?2:i===3?2+1*f:i===4?3+4*f:7+3*f
 // One more column terminates at the slip plane. The distorted region moves
 // by a single lattice period as successive neighbours change partners.
 const point=(k,row)=>{
   let top=row<4,x=98+58*k,y=338+54*row
   if(top){
     let dist=Math.abs(k-loc),w=Math.exp(-.32*(3-row))
     x-=58*(.5+.5*Math.tanh((k-loc)*.94*w))*(i===5?1-f:1)
     y-=13*w*Math.exp(-dist*dist*.65)
   }
   return [x,y]
 }
 const rowY=527
 if(i>=2)line(76,rowY,648,rowY,d,2,[7,7])
 for(let row=0;row<8;row++){
   for(let k=0;k<(row<4?10:9);k++){
     let [x,y]=point(k,row)
     if(row<3||row>3&&row<7)line(x,y,...point(k,row+1),sub+'69',2)
     if(k<(row<4?9:8))line(x,y,...point(k+1,row),sub+'51',2)
     const sel=row<4&&Math.abs(loc-k)<.6
     atom(p,x,y,13,sel?d:row<4?a:b)
   }
 }
 if(loc<9.5){
   const [x,y]=point(Math.min(9,Math.round(loc)),3)
   if(i===0)arrow(x,292,x,y-22,d,5,14,f)
   if(i>0)arc(x,y,24,0,tau,white,3)
 }
 if(i>=3){
   arrow(206,289,514,289,a,5,15)
   arrow(514,774,206,774,b,5,15)
 }
 text(['Zusätzliche Reihe','Halbebene im Schnitt','Kante im Querschnitt','Gleitebene','Neue Nachbarn','Versatz am Rand'][i],360,i>=3?819:788,27,white)
}
function quer({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 const f=ramp(u,.02,.69),k=i===0?0:i===1?f:1
 const L=307+108*k,W=151-16*k,T=546-L/2,B=546+L/2
 box(284,393,152,307,3,null,sub+'6c',3)
 box(360-W/2,T,W,L,6,a+'1f',a,4)
 for(let n=1;n<6;n++)line(360-W/2,T+n*L/6,360+W/2,T+n*L/6,a+'52',2)
 line(360,T,360,B,sub+'55',2,[5,6])
 arrow(360,T,360,T-55,d,5,16);arrow(360,B,360,B+55,d,5,16)
 if(i<=2){
   line(207,T,207,B,b,3);for(let y of [T,B])line(193,y,221,y,b,3)
   text('Länge',116,501,24,sub)
   math(num(100+.2*k,2)+' mm',118,546,28,b)
   if(i===0)math('20 mm',360,554,31,white)
   if(i===2)math('2 ‰',529,547,36,d)
 }else{
   // Show the sign of the transverse strain.
   for(let j of [-1,1])arrow(360+j*129,502,360+j*(W/2+2),502,b,5,14)
   math(i===3?'ν = 0,3':i===4?'−0,6 ‰':'−0,012 mm',545,629,32,b)
   if(i===5)math('19,988 mm',360,467,24,white,126)
 }
 text('Form überzeichnet',539,302,23,sub)
}
function zugmaximum({i,u,t,a,b,d,white,sub,ink,text,math,mark,arrow,box,grid,line,layer,clip,plot,arc,dot,pathLine}){
 grid()
 const f=ramp(u,.03,.69),P=(x,y)=>[132+x*465,749-y*37]
 const g=x=>x<.14?40*x:x<.69?10-4.4*((x-.69)/.55)**2:10-2*((x-.69)/.31)**2
 arrow(132,749,650,749,sub,2.4,12)
 arrow(132,749,132,334,sub,2.4,12)
 math('F / kN',126,304,29,white)
 text('Verlängerung',515,791,26,sub)
 for(let y of [0,4,8,10]){
   math(y,91,P(0,y)[1],27,sub)
   if(y>0)line(...P(0,y),...P(1,y),sub+'54',2,[6,6])
 }
 let k=i===0?f*.14:i===1?.14+.55*f:i===2?.69+.31*f:1
 plot(x=>P(x,g(x)),0,k,166,a,6,1,true)
 if(i<3)mark(...P(k,g(k)),d,8)
 if(i===0){
   box(308,395,234,64,7,b+'21',b,3)
   math('A₀ = 25 mm²',425,427,31,b)
 }else if(i>1){
   line(...P(0,10),...P(.69,10),b,3,[4,7])
   mark(...P(.69,10),b,9)
   math('10 kN',444,321,37,b);if(i===2)text('Maximum',307,351,22,b)
   if(i>=3||f===1){mark(...P(1,8),d,8);math('8 kN',588,493,32,d);if(i===2)text('Bruch',587,531,23,d)}
   if(i>=3){
     box(266,566,328,94,18,ink,b+'ac')
     math(i===3?'Rₘ = Fₘ / A₀':i===4?'10 000 N / 25 mm²':'400 MPa',430,613,35,b)
   }
 }
}
module.exports={innen,packung,versetzung,quer,zugmaximum}
