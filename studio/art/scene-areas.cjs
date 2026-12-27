const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function kreuz({i,t,u,age,at,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d,pathLine}){
 grid()
 const P=(x,y,z=0)=>[213+x*97-y*62,663+x*26-y*81-z*26]
 const O=P(0,0),A=P(4,0),B=P(1,3),D=P(5,3)
 for(let k=0;k<=4;k++)line(...P(k,0),...P(k+1,3),sub+'3d',2)
 for(let k=0;k<=3;k++)line(...P(k/3,k),...P(k/3+4,k),sub+'3d',2)
 if(i>0)layer(i===1?ramp(u,.02,.55):i===5?1-ramp(u,.01,.77):1,()=>pathLine([A,D,B],b,4,[9,8],true,b+'31'))
 pathLine([O,A,B],a,3,[],true,a+'40')
 arrow(...O,...A,a,7);arrow(...O,...B,b,7)
 mark(...O,white,6);math('a',403,777,43,a);math('b',102,568,43,b)
 if(i===2)badge('4 · 3',486,361,d,34)
 if(i>=3){
   arrow(...O,...P(0,0,12),d,7,18,i===3?ramp(u,.03,.69):1)
   badge('12',208,306,d,26)
 }
 if(i>=4){
   line(...A,...B,white,4)
   badge('6',335,648,a,28)
   if(i===4)badge('6',407,568,b,28)
 }
}
function spiegel({i,u,t,age,grid,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d,pathLine}){
 grid()
 const P=(x,y)=>[180+100*x,631-69*y]
 arrow(...P(-1,0),...P(4.5,0),sub,2,12)
 arrow(...P(0,-2.8),...P(0,4.8),sub,2,12)
 for(let n=-2;n<=4;n++){
    math(num(n),139,P(0,n)[1],26,sub)
    line(...P(-.055,n),...P(.055,n),sub,2)
 }
 const p=P(2,4),h=P(2,1),p2=P(2,-2)
 line(...P(-.9,1),...P(4.4,1),a,6)
 badge('y = 1',561,525,a)
 mark(...p,b,9);badge('P (2 | 4)',490,355,b,23)
 if(i>0){
    arrow(...p,...h,b,5,14,i===1?ramp(u,.03,.7):1)
    mark(...h,a,7)
    pathLine([P(2.23,1),P(2.23,1.3),P(2,1.3)],a,3)
    math('H',434,592,33,a)
 }
 if(i>=2)badge('−3',295,464,b)
 if(i>=3){
    const value=i===3?ramp(u,.07,.85):1
    arrow(...h,...p2,d,5,14,value)
    layer(sat(value*2),()=>badge('−3',295,699,d))
    layer(ramp(value,.65,1),()=>{mark(...p2,d);badge('P′ (2 | −2)',524,774,d,22)})
 }
}
module.exports={kreuz,spiegel}
