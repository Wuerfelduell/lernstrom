const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function hopital({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark}){
 grid()
 const expr=[['eˣ − 1 − x','x²'],['eˣ − 1','2x'],['eˣ','2']]
 const k=Math.floor(i/2)
 const frac=(x,y,n,col,large=false)=>{
   const w=large?168:111
   box(x-w,y-103,w*2,206,23,col+'12',col+'97',2)
   math(expr[n][0],x,y-50,large?58:45,col,w*2-15)
   line(x-w+20,y,x+w-20,y,sub,3)
   math(expr[n][1],x,y+50,large?58:45,col,w*2-15)
 }
 badge(['Ausgangsform','Erste Anwendung','Zweite Anwendung'][k],360,350,sub)
 if(i===2||i===4){
  frac(192,540,k-1,sub)
  for(const s of [-1,1])arrow(320,540+s*50,393,540+s*50,d,4,13,ramp(u,.02,.51))
  layer(ramp(u,.24,.68),()=>frac(526,540,k,a))
  badge('getrennt ableiten',360,765,d)
 }else{
  frac(360,545,k,a,true)
  const val=i===0?'x → 0':i===5?'1 / 2 = 0,5':'0 / 0'
  layer(ramp(u,.05,.6),()=>badge(val,360,745,i===5?a:d,31))
 }
}
function interpolation({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark}){
 const P=(x,y)=>[132+x*214,749-y*68]
 for(let j=0;j<=5;j++){
   line(...P(0,j),...P(2.26,j),sub+'48',1.5)
   if(j)text(j,100,P(0,j)[1],22,sub)
 }
 for(let x=0;x<=2;x+=.5){
   line(...P(x,0),...P(x,5.9),sub+'48',1.5)
   text(num(x),P(x,0)[0],790,23,x===1.5?d:sub)
 }
 arrow(...P(0,0),...P(2.39,0),sub,2,12);arrow(...P(0,0),...P(0,6.12),sub,2,12)
 if(i===1||i===5){
   plot(x=>P(x,3*x-1),1,2,10,b,5,i===1?ramp(u,.01,.58):1)
   line(...P(1.5,0),...P(1.5,3.5),d,3,[7,7])
   mark(...P(1.5,3.5),b,6)
 }
 if(i>=3)plot(x=>P(x,1+x*x),-.18,2.2,110,a,6,i===3?ramp(u,.1,.79):1,true)
 for(const x of [0,1,2]){
   const [X,Y]=P(x,x*x+1)
   const z=i===2||i===4?ramp(u,x*.26,x*.26+.23):1
   mark(X,Y,i===2||i===4?d:a,6+4*z)
   if(i===2||i===4)layer(z,()=>badge('('+x+' ∣ '+(x*x+1)+')',X+10,Y-63,d,21))
 }
 if(i===0)math('?',453,542,58,d)
 if(i===1)badge('Gerade   3,50',313,389,b)
 if(i===3)badge('p(x) = 1 + x²',322,388,a)
 if(i===5){
   mark(...P(1.5,3.25),a,6)
   line(...P(1.5,3.25),...P(0,3.25),a,2,[7,6])
   badge('Parabel   3,25',297,422,a)
   badge('Gerade    3,50',297,360,b)
 }
}
module.exports={hopital,interpolation}
