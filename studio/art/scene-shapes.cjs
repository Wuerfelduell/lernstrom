const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function transpose({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,at}){
 grid()
 const f=ramp(t,12.4,19.1)
 const matrix=(x,y,n,col,p)=>{
   for(let j=0;j<n;j++){
    const r=Math.floor(j/3),c=j%3,w=140
    // Each entry follows a separate arc to the transposed cell.
    const destX=lerp((c-1)*w,(r-.5)*w,p)+(r===0?-1:1)*Math.sin(p*pi)*101
    const destY=lerp((r-.5)*w,(c-1)*w,p)+(c-1)*Math.sin(p*pi)*70
    const tone=j===2?d:r===0?a:b
    const scale=1-.32*Math.sin(pi*p)
    at(x+destX,y+destY,()=>{
     box(-54,-54,108,108,19,'#10182b',tone,3)
     box(-53,-53,106,106,19,tone+'22')
     text(j+1,0,0,50,tone,'center','mono',500)
    },0,scale)
   }
 }
 if(i<5){
   matrix(360,555,6,a,f)
   if(i===1){
     for(const [j,label] of ['1','2','3'].entries())text(label,220+140*j,373,28,a)
     for(const j of [0,1])text(j+1,112,485+140*j,30,b)
     badge('2 Zeilen × 3 Spalten',360,799,a)
   }else if(i===0)badge('a',360,756,a,29)
   else if(i===2)badge('Zeile ↔ Spalte',360,818,d)
   else if(i===3)badge('Position  (1, 3)  →  (3, 1)',360,818,d)
   else badge('3 Zeilen × 2 Spalten',360,818,b)
 }else{
   at(176,487,()=>matrix(0,0,6,a,0),0,.53)
   at(544,487,()=>matrix(0,0,6,b,1),0,.53)
   math('·',360,487,76,white)
   for(const [k,s] of ['2','×','3','3','×','2'].entries()){
     let X=118+(k%3)*57+(k>=3?369:0)
     math(s,X,662,47,k===2||k===3?d:k===0||k===5?a:sub)
   }
   layer(ramp(u,.03,.35),()=>line(232,698,487,698,d,4))
   layer(ramp(u,.46,.74),()=>{arrow(118,707,253,778,a,4);arrow(602,707,467,778,a,4);badge('2 × 2',360,784,a,31)})
 }
}
module.exports={transpose}
