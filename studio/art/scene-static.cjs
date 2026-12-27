const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function freischnitt({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc,dot}){
 grid()
 const P=x=>119+x*121
 box(P(0)-15,525,514,31,9,'#354861',white,2)
 const f=ramp(t,5.9,10.4)
 for(const x of [0,4]){
   const X=P(x)
   layer(1-f,()=>{
     pathLine([[X,557],[X-43,621],[X+43,621]],b,4,[],true,b+'38')
     if(x)for(let k=-1;k<=1;k++){dot(X+27*k,634,12,ink);arc(X+27*k,634,11,0,tau,b,2)}
     line(X-53,x?647:624,X+53,x?647:624,white,4)
     for(let k=-4;k<=4;k++)line(X+11*k,x?650:627,X+11*k-9,x?665:642,sub,2)
   })
   mark(X,553,x===0?a:b)
   text(x===0?'A':'B',X,486,31,x===0?a:b)
 }
 const F=P(1)
 arrow(F,343,F,521,d,7,18,ramp(t,.1,1.9));badge('12 N',F,311,d)
 if(i>=1)layer(f,()=>{
   arrow(P(0),i===5?697:703,P(0),562,a,7,19)
   arrow(P(4),i>=4?607:703,P(4),562,b,7,19)
   if(i===1){arrow(P(0)+133,575,P(0)+21,575,a,4,13);math('Ax',241,620,32,a)}
   badge(i===5?'9 N':'Ay',199,681,a)
   badge(i>=4?'3 N':'By',521,650,b)
 })
 if(i===3){
   arc(P(0),550,69,-2.16,.5,d,5,false)
   arrow(P(0)+68,564,P(0)+60,586,d,5,14)
   badge('Hebelarm in A = 0',382,445,a,22)
 }
 line(P(0),765,P(4),765,sub,2)
 for(const k of [0,1,4])line(P(k),742,P(k),783,sub,2)
 text('1 m',P(.5),808,28,d);text('3 m',P(2.5),808,28,sub)
 if(i===4||i===5)badge('4 m',P(2),729,b,22)
}
function feder({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark}){
 grid()
 const spring=(x,top,color)=>{
   const y=top+14,k=(704-y)/10,pts=[[x,top],[x,y]]
   for(let j=1;j<10;j++)pts.push([x+(j%2?40:-40),y+k*j])
   pts.push([x,704],[x,730])
   pathLine(pts,color,6)
 }
 const f=ramp(t,11.4,14.4),amount=i===0?2*ramp(u,.08,.91):i===1?2+2*ramp(u,.13,.86):4/(1+f)
 const top=473+31*amount
 line(103,732,615,732,sub,6)
 for(let x=112;x<627;x+=24)line(x,742,x-14,757,sub,2)
 line(123,445,568,445,sub,2,[7,7])
 box(163,top-28,394,28,8,'#36516b',white,3)
 if(i===1||i===2||i===5)badge(num(amount)+' cm',580,367,d,22)
 arrow(360,top-137,360,top-29,d,7,18)
 badge(num(amount*(10+10*f),0)+' N',360,top-179,d)
 spring(360-f*93,top,a)
 layer(f,()=>spring(360+f*93,top,b))
 if(i>=3){
    for(let n of [-1,1]){
      const x=360+n*93,color=n===-1?a:b
      arrow(x,top+55,x,top,color,5,14)
      badge(i===4?'10 N/cm':'20 N',x,802,color,24)
    }
 }else badge('10 N/cm je Feder',360,803,a,23)
 if(amount>.3){
   line(604,445,604,top-28,d,4)
   for(const y of [445,top-28])line(586,y,621,y,d,4)
 }
}
function schwerpunkt({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,arc,dot}){
 grid()
 const P=(x,y)=>[101+x*82,705-y*82]
 const shape=[[0,0],[6,0],[6,1],[4,1],[4,3],[6,3],[6,4],[0,4]].map(([x,y])=>P(x,y))
 pathLine(shape,a,4,[],true,a+'26')
 for(let j=1;j<=5;j++){
   if(j===5){for(let h of [0,3])line(...P(j,h),...P(j,h+1),sub+'69',1.8)}
   else line(...P(j,0),...P(j,4),sub+'69',1.8)
 }
 for(let j=1;j<4;j++)line(...P(0,j),...P(j===2?4:6,j),sub+'69',1.8)
 const s=i===0?ramp(u,.22,.93):i===1?0:i===2?ramp(u,.18,.95):1
 layer(1-s*.78,()=>box(P(4,3)[0]+s*54,P(4,3)[1],164,164,1,d+'32',d,3))
 text('6 cm',347,331,28,sub)
 text('4',68,532,27,sub)
 for(let j=0;j<=6;j++)text(j,P(j,0)[0],743,23,sub)
 if(i>0){
   const f=i===5?ramp(u,.06,.69):0
   const x=3-.4*f
   line(...P(3,0),...P(3,4),white,2,[7,6])
   mark(...P(x,2),b,11)
   if(i===2||i===3){line(...P(5,0),...P(5,2),d,2,[7,5]);mark(...P(5,2),d,10)}
   if(i===5){line(...P(x,0),...P(x,2),b,3);badge('x = '+num(x,2)+' cm',285,802,b)}
   else badge(['','24 cm²','4 cm²','72 − 20 = 52 cm³','20 cm²'][i],358,806,i===2?d:a)
 }
}
module.exports={freischnitt,feder,schwerpunkt}
