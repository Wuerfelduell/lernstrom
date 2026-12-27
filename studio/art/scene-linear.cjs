const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function parameter({i,u,t,age,intro,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
 grid()
 const v=i<3?'a':i===3?'1':i===4?'a':'3'
 function row(y,values,color){
   box(73,y-52,574,104,19,color+'12',color+'95',2)
   for(let j=0;j<3;j++)math(values[j],187+175*j,y,47,color,143)
   line(449,y-37,449,y+37,sub+'7d',2)
 }
 for(const [j,label] of ['x','y','Wert'].entries())text(label,187+175*j,319,25,sub,'center','mono')
 row(411,['1','1','3'],a)
 if(i===0)badge('?',360,636,d,39)
 if(i>=1)row(544,['1',v,'5'],b)
 if(i>=2){
   const coeff=i===3?'0':i===5?'2':'a − 1'
   const col=i===3?d:i===4?b:a
   layer(intro,()=>{
     arrow(187,603,187,646,col,4,12)
     row(711,['0',coeff,'2'],col)
   })
   if(i===3)layer(ramp(u,.14,.67),()=>line(313,744,408,683,d,6))
   if(i===4)badge('a ≠ 1',360,814,b)
   if(i===5)badge('2 + 3 · 1 = 5',360,814,a)
 }
}
function inverse({i,u,t,age,axis,grid,box,mark,line,dot,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
 grid()
 const factor=i===0?ramp(u,.06,.91):i===1?ramp(u,.02,.72):i===2?1:i===3?1-ramp(u,.04,.86):Math.sin(pi*u)**2
 const P=(x,y)=>[118+150*x,661-150*y]
 for(let n=0;n<=3;n++){
    line(...P(n,-.13),...P(n,1.22),sub+'55',2)
    math(n,...P(n,-.19),27,sub)
 }
 for(let y of [0,.5,1])line(...P(-.25,y),...P(3.43,y),sub+'55',2)
 const shape=k=>[P(0,0),P(1,0),P(1+k,1),P(k,1)]
 pathLine(shape(0),b+'cf',4,[6,9],true,b+'12')
 pathLine(shape(2*factor),a,6,[],true,a+'38')
 for(let y of [.25,.5,.75])line(...P(2*factor*y,y),...P(1+2*factor*y,y),a+'af',2)
 for(let x of [.25,.5,.75])line(...P(x,0),...P(x+2*factor,1),a+'af',2)
 mark(...P(1+2*factor,1),d,9)
 if(i===3||i===4)arrow(...P(3,1.32),...P(1,1.32),b,5,17)
 else arrow(...P(1,1.32),...P(3,1.32),d,5,17)
 if(i===5)badge('F = 1',361,348,a,28)
 else{
   const minus=i===3||i===4
   badge(minus?'− 2y':'+ 2y',405,339,minus?b:d,27)
   badge('('+num(1+factor*2)+' | 1)',393,812,d,23)
 }
}
function produkt({i,u,t,age,intro,grid,box,mark,line,dot,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
 grid()
 let q=i===5?Math.min(3,Math.floor(ramp(u,0,.81)*4)):0
 const matrix=(x,y,nums,side)=>{
   const col=side==='L'?a:side==='R'?b:d
   for(let k=0;k<4;k++){
     const row=Math.floor(k/2),r=k%2
     const lit=i===0?false:side==='L'?(i<3?k===0:row===Math.floor(q/2)):side==='R'?(i<3?k===0:r===q%2):k===q
     const X=x+(r-.5)*93,Y=y+(row-.5)*86
     if(lit)box(X-40,Y-38,80,76,15,col+'2e',col,2)
     math(nums[k],X,Y,43,lit?col:white)
   }
   for(let dir of [-1,1]){
     const X=x+dir*108
     pathLine([[X-dir*13,y-94],[X,y-94],[X,y+94],[X-dir*13,y+94]],sub,3)
   }
 }
 matrix(197,419,['1','2','3','4'],'L')
 matrix(522,419,['5','6','7','8'],'R')
 math(i===0?'?':i<3?'*':'·',360,419,69,d)
 if(i===0){badge('Times',198,665,a,29);badge('Dot',520,665,b,29);return}
 if(i===1||i===3)badge(i===1?'Feld für Feld':'Zeile × Spalte',360,666,d,27)
 else {
   const product=i===2?[5,12,21,32]:[19,22,43,50]
   arrow(360,526,360,575,d,4,14)
   matrix(360,698,product.map((n,k)=>k<=q?n:'·'),'out')
   if(i===4)badge('5 + 14',560,681,d,25)
 }
}
function konjugiert({i,u,t,age,intro,axis,grid,box,mark,line,dot,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
 if(i<2){
   const P=axis(310,556,157,154,1.54,1.44,['Re','Im'])
   arrow(...P(0,0),...P(1,-1),b,7)
   badge('1 − i',543,746,b,24)
   if(i===1){
     const y=-1+2*ramp(u,.05,.79)
     line(...P(1,-1),...P(1,1),d,3,[4,6])
     arrow(...P(0,0),...P(1,y),a,7)
     mark(...P(1,y),a,7)
     layer(ramp(u,.48,.86),()=>badge('1 + i',541,367,a,24))
   }
   return
 }
 grid()
 const values=[['(3 + i) · (1 + i)','(1 − i) · (1 + i)'],['(3 + i) · (1 + i)','1 − i²'],['3 + i + 3i + i²','2'],['2 + 4i','2']][i-2]
 math(values[0],360,414,58,i===4?a:white)
 line(111,490,609,490,white,4)
 math(values[1],360,564,58,i===3?b:white)
 if(i!==2){
   arrow(360,642,360,686,d,4,13,ramp(u,.02,.31))
   layer(ramp(u,.2,.55),()=>badge(i===3?'1 − (−1) = 2':i===4?'2 + 4i':'1 + 2i',360,756,a,36))
 }
}
function periode({i,t,u,age,grid,plot,arc,dot,mark,arrow,box,line,text,math,badge,layer,white,sub,ink,a,b,d}){
 const w=i===0?4:i===1?4:i===2?2+2*ramp(u,.09,.78):i===5?4+4*ramp(u,.05,.78):4
 const h=i===1?1+ramp(u,.09,.63):2
 const P=(x,y)=>[76+x*139,577-y*83]
 for(let k=0;k<=4;k++){
   line(...P(k,-2.36),...P(k,2.38),sub+'50',2)
   math(k,...P(k,-2.62),25,sub)
 }
 arrow(...P(0,0),...P(4.17,0),sub,3,14)
 for(let k of [-2,2])line(...P(0,k),...P(4.11,k),d+'8a',2,[5,6])
 if(i===1||i===5)plot(x=>P(x,(i===1?1:2)*Math.sin(4*x)),0,4.1,167,b+'aa',4)
 plot(x=>P(x,h*Math.sin(w*x)),0,4.1,250,a,6,i===0?ramp(u,.01,.71):1,true)
 if(i===0)badge('A oder ω?',361,330,d,28)
 else if(i===1)badge('A = '+num(h),361,330,d,28)
 else {
   const t1=pi/(2*w),t2=t1+tau/w
   for(let t0 of [t1,t2]){
     line(...P(t0,2.93),...P(t0,2),d,2,[7,5])
     mark(...P(t0,2),d,8)
   }
   arrow(...P(t1,2.82),...P(t2,2.82),d,4,13)
   badge(i===2?'ω = '+num(w):i===3?'T = ?':'T ≈ '+num(tau/w,2)+' s',488,335,b,25)
 }
}
module.exports={parameter,inverse,produkt,konjugiert,periode}
