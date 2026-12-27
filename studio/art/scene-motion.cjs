const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
// Involute profiles from a common module, with a small visual clearance.
const polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)]
function profile(z,r){
 const beta=20*pi/180,base=r*Math.cos(beta),m=2*r/z
 const root=r-1.25*m,tip=r+m,start=Math.max(root,base)
 const half=pi/(2*z)+Math.tan(beta)-beta-.003
 const points=[]
 for(let k=0;k<z;k++){
   let center=tau*k/z
   points.push(polar(root,center-pi/z))
   for(let side of [-1,1]){
     if(side<0)points.push(polar(root,center-half))
     for(let j=0;j<=7;j++){
       const s=lerp(start,tip,side<0?j/7:1-j/7)
       const t=Math.sqrt(Math.max(0,(s/base)**2-1))
       points.push(polar(s,center+side*(half-t+Math.atan(t))))
     }
     if(side>0)points.push(polar(root,center+half))
   }
 }
 return points
}
const teeth=[profile(12,92),profile(24,184)]
function zahnrad({i,u,t,age,at,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d,pathLine}){
 grid()
 const spin=i===0?t*.56:i===1?u*pi/2:i===2?tau*ramp(u,0,.91):i===3?tau+pi*ramp(u,.1,.97):3*pi+((i-4)+u)*tau
 for(const [j,z,r,x,col] of [[0,12,92,170,a],[1,24,184,446,b]]){
   const angle=j===0?spin:pi+pi/24-spin/2
   at(x,550,()=>{
     pathLine(teeth[j],col,3,[],true,col+'35')
     for(let n=0;n<6;n++){
       const p=tau*n/6
       line(...polar(r*.25,p),...polar(r*.65,p),col+'aa',j?13:7)
     }
     dot(0,0,r*.26,ink)
     arc(0,0,r*.26,0,tau,col,3)
     arc(0,0,r*.72,0,tau,col+'af',2)
     arc(0,0,r,0,tau,col+'90',2,false,[6,9])
     mark(r*.84,0,d,j?9:7)
     dot(0,0,6,col,true)
   },angle)
   const theta=j?-1:1,theta0=j?-pi/2:pi/2
   const x0=theta0-theta*.8,x1=theta0+theta*.8
   const rr=r*.45
   at(x,550,()=>{
     arc(0,0,rr,x0,x1,white,4,theta<0)
     arrow(...polar(rr,x1-theta*.22),...polar(rr,x1+theta*.04),white,4,11)
   })
 }
 badge('12 Zähne',155,332,a,25)
 badge('24 Zähne',478,310,b,25)
 if(i===1){
    arc(262,550,44,0,tau,d,3);arrow(227,429,251,501,d,4,14)
 }
 if(i>=2){
   const p=i===2?ramp(u,0,.91):1
   const n=Math.floor(p*12+.0001)
   const values=i===2?[n+' / 12',n+' / 24']:i===5?['600 min⁻¹','300 min⁻¹']:['1 Runde','½ Runde']
   badge(values[0],163,794,a,25);badge(values[1],492,794,b,25)
 }
}
function viertakt({i,u,t,age,at,c,grid,clip,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d,pathLine}){
 grid()
 const p=i===0||i===5?4*u:i-1+.99999*ramp(u,0,.99)
 const k=Math.floor(p)%4,f=p%1,theta=p*pi,C=299,cy=692,r=62,L=177
 const X=C+r*Math.sin(theta),Y=cy-r*Math.cos(theta)
 const pin=Y-Math.sqrt(L*L-(X-C)**2),top=pin-30
 const left=C-102,right=C+102,deck=371
 const int=k===0,ex=k===3,col=[a,b,d,sub][k]
 // Cylinder and charge
 box(left,deck,204,238,3,'#0b1424')
 const density=[.28,.32+.43*f,.7-.36*f,.35][k]
 layer(density,()=>box(left,deck,204,top-deck,2,col))
 clip(left,deck,204,top-deck,()=>{
    for(let n=0;n<19;n++){
      const tx=left+12+((n*139+12*Math.sin(n+3*t)+186)%180)
      const ty=deck+5+(top-deck-10)*((n*.618+Math.sin(t*2.7+n)*.065+1)%1)
      dot(tx,ty,3.8,col,true)
    }
 })
 // Port channels and poppet valves
 for(let dir of [-1,1]){
   const x=C+dir*56,open=dir===-1?int:ex,lift=open?19*Math.sin(f*pi):0,clr=dir===-1?a:sub
   const end=x+dir*103
   pathLine([[end,317],[x,317],[x,deck]],'#44516a',35)
   pathLine([[end,317],[x,317],[x,deck]],ink,26)
   line(x,292+lift,x,deck+lift,sub,4)
   line(x-18,deck+lift,x+18,deck+lift,open?clr:white,8)
   if(open){
     if(int){arrow(end,317,x-18,317,a,5,14);arrow(x+12,329,x+12,373,a,4,12)}
     else{arrow(x+11,374,x+11,331,sub,4,12);arrow(x+19,317,end,317,sub,5,14)}
   }
   line(x-45,deck,x-20,deck,sub,7)
   line(x+20,deck,x+45,deck,sub,7)
 }
 for(let x of [left,right])line(x,deck,x,613,sub,8)
 line(C,319,C,376,white,6);box(C-8,322,16,31,2,sub)
 if(k===2&&f<.23){
   layer(1-ramp(f,.1,.23),()=>{
     for(let n=0;n<9;n++){
       const ang=n*pi/8
       line(C+9*Math.cos(ang),381+9*Math.sin(ang),C+32*Math.cos(ang),381+32*Math.sin(ang),d,4)
     }
     dot(C,379,11,white,true)
   })
 }
 // Slider-crank with exact rod length
 arc(C,cy,r,0,tau,sub+'7d',3,false,[7,6])
 line(C,cy,X,Y,a,18)
 line(C,pin,X,Y,'#92a7c7',15)
 line(C,pin,X,Y,white,3)
 mark(X,Y,d,9);dot(C,cy,10,sub);dot(C,cy,5,ink)
 box(left+5,top,194,44,6,'#7c909e',white,2)
 line(left+7,top+9,right-7,top+9,ink,4)
 mark(C,pin,white,6)
 const words=['Einlass','Verdichten','Arbeit','Auslass']
 badge(words[k],546,425,col,23)
 const dir=k%2?-1:1
 arrow(524,558-dir*51,524,558+dir*51,col,6,16)
 math(Math.round(p*180)+'°',533,690,43,col)
 badge((k+1)+' / 4',298,807,col,23)
}
module.exports={zahnrad,viertakt}
