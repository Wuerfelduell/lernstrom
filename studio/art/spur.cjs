const {pi,tau,lerp}=require('./paint.cjs')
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
module.exports={polar,profile}
