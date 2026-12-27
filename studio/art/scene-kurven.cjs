const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function skalar({i,u,t,a,b,d,white,sub,ink,text,math,arrow,box,grid,line,mark,layer,pathLine}){
 grid()
 const coords=[[2,1,0],[3,-1,2],[6,-1,0]]
 if(i<3){
   const f=ramp(u,.04,.68)
   for(let j=0;j<(i===0?2:3);j++){
     const y=380+j*129,c=[a,b,d][j]
     math(['a','b','a*b'][j],123,y+4,37,c)
     for(let k=0;k<3;k++){
       const x=255+144*k
       layer(j<2||i===2?1:sat(2*f-k*.5),()=>{
         box(x-58,y-43,116,86,17,ink,c+'89')
         math(num(coords[j][k]),x,y+4,45,c)
       })
       if(j===0&&i>0)math('×',x,y+67,30,white)
       if(j===1&&i>0)arrow(x,y+47,x,y+78,d,3,10)
       if(j===2&&k<2&&i===2)math('+',x+72,y,26,white)
     }
   }
   if(i===2){
     for(let k=0;k<3;k++)arrow(255+k*144,690,360,760,d,3,13,f)
     box(301,753,118,69,18,ink,d,3)
     math('5',360,790,43,d)
   }else text(i?'Drei Produkte':'Zwei Vektoren',360,785,33,white)
   return
 }
 const P=[298,529],phi=-.42,th=1.04
 // Orthonormal coordinates along a, b-a and a×b. u,v,w are Euclidean lengths.
 function T(u,v,w){
   const x=u*Math.cos(phi)-v*Math.sin(phi)
   const z=u*Math.sin(phi)+v*Math.cos(phi)
   return [P[0]+45*x,P[1]+45*(Math.sin(th)*z-Math.cos(th)*w)]
 }
 const r=Math.sqrt(5),h=Math.sqrt(45)
 const A=T(r,0,0),B=T(r,3,0)
 pathLine([P,A,T(2*r,3,0),B],a+'aa',3,[],true,a+'1f')
 arrow(...P,...A,a,6,16);arrow(...P,...B,b,6,16)
 math('a',A[0]+15,A[1]-28,35,a);math('b',B[0]+35,B[1]+17,35,b)
 const factor=i===3?ramp(u,.02,.57):i===5?1-2*ramp(u,.1,.68):1
 const C=T(0,0,h*factor)
 arrow(...P,...C,d,7,21)
 mark(...P,white,6)
 math(i===5&&factor<0?'b × a':'a × b',C[0]-79,C[1]+(factor<0?5:-6),36,d)
 if(i===4)pathLine([T(.57,0,0),T(.57,0,.57),T(0,0,.57)],white,3)
 const msg=i===4?'2 · 2 + 1 · (−4) + 0 · (−5) = 0':i===5&&factor<0?'(−2, 4, 5)':'(2, −4, −5)'
 box(80,749,560,71,20,ink,d+'65');math(msg,360,788,35,white,540)
}
function jordan({i,u,t,a,b,d,white,sub,ink,grid,text,math,line,box,arc,pathLine,layer,arrow}){
 grid()
 const M=[[[2,1,1,0],[1,1,0,1]],[[1,1,0,1],[2,1,1,0]],[[1,1,0,1],[0,-1,1,-2]],[[1,1,0,1],[0,1,-1,2]],[[1,0,1,-1],[0,1,-1,2]]]
 const f=ramp(u,.08,.51),X=k=>147+k*127+(k>1?45:0),Y=k=>469+139*k
 text(i>=4?'Einheitsmatrix':'Linke Hälfte',209,343,29,a)
 text(i>=4?'Inverse':'Rechte Hälfte',506,343,29,b)
 line(360,382,360,692,sub,3)
 for(let z of [1,-1]){
   const x=z>0?642:78
   pathLine([[x-z*17,391],[x,391],[x,681],[x-z*17,681]],white,3)
 }
 for(let j=0;j<2;j++)for(let k=0;k<4;k++){
   let x=X(k),y=Y(j),tone=k<2?a:b
   if(i===1){
     y=lerp(Y(j),Y(1-j),f)
     x+=(j?1:-1)*36*Math.sin(pi*f)
   }
   const focus=(i===1)||(j===1&&(i===2||i===3))||(j===0&&i===4)
   const cell=(n,alpha)=>{
     layer(alpha,()=>{
       box(x-47,y-52,94,104,17,ink,focus?d:tone+'90',focus?3:2)
       math(num(M[n][j][k]),x,y+4,54,tone)
     })
   }
   if(i<2)cell(0,1)
   else if(i<5&&focus){cell(i-1,1-f);cell(i,f)}
   else cell(Math.min(i,4),1)
 }
 if(i===5){
   math('A · A⁻¹ = I',360,781,48,b)
 }else{
   const tags=['Start mit A und I','Ganze Zeilen tauschen','Zweite Zeile berechnen','Vorzeichen umkehren','Oben die Eins entfernen']
   text(tags[i],360,781,34,i===0?white:d)
 }
}
function zielmenge({i,u,t,a,b,d,white,sub,ink,text,math,line,grid,plot,mark,box,arrow,layer}){
 grid()
 const X=x=>241+x*113,Y=y=>655-y*91
 const height=i===1?lerp(2.9,.45,ramp(u,.04,.84)):i===2?lerp(.45,-.66,ramp(u,0,.63)):i===3?0:i===4?lerp(.27,2.4,ramp(u,.04,.66)):1
 for(let k=-1;k<=3;k++)line(X(k),313,X(k),724,white+'18',2)
 for(let k=1;k<=3;k++)line(79,Y(k),608,Y(k),white+'18',2)
 arrow(68,Y(0),634,Y(0),sub,3,14);arrow(X(0),724,X(0),301,sub,3,14)
 text('x',617,686,25,sub);text('y',216,312,25,sub);text('0',220,679,25,sub)
 if(i>=3){
   arrow(82,Y(0)-7,82,315,b,6,17)
   text('y > 0',422,332,32,b)
 }
 const pts=x=>[X(x),Y(Math.exp(-x))]
 const end=plot(pts,-1.27,3.33,170,a,6,i===0?ramp(u,0,.82):1,true)
 if(i===0)mark(...end,a)
 else{
   const y=Y(height),tone=height>0?b:d
   line(79,y,601,y,tone,4,[10,7])
   if(height>=Math.exp(-3.33))mark(X(-Math.log(height)),y,b,10)
   if(i!==3)text('y = '+num(height,2),528,y-32,26,tone)
 }
 const tags=['Streng fallend','Höchstens ein Treffer','Negative Werte fehlen','Null wird nie erreicht','Genau ein Urbild für jedes y > 0','y = 1  ⇒  x = 0']
 box(76,763,568,63,18,ink)
 text(tags[i],360,794,31,i===2||i===3?d:b,'center','body',600,543)
}
function wellenbild({i,u,t,a,b,d,white,sub,ink,grid,text,math,box,line,arrow,mark,plot,layer}){
 grid()
 const X=t=>111+84*t,Y=y=>588-y*53
 const fun=(t,s=1)=>[X(t),Y(1+3*Math.cos(pi*(t-s)/2))]
 for(let k=0;k<=6;k++){
   line(X(k),343,X(k),714,white+'23',2)
   text(k,X(k),737,24,sub)
 }
 for(let k=-2;k<=4;k++){
   line(111,Y(k),626,Y(k),white+'1f',2)
   if([-2,0,1,4].includes(k))text(num(k),80,Y(k),24,sub)
 }
 arrow(95,Y(0),657,Y(0),sub,2,13);arrow(X(0),715,X(0),315,sub,2,13)
 text('t',650,623,25,sub)
 if(i>=1)line(X(0),Y(1),X(6),Y(1),b,3,[10,7])
 if(i>0&&i<3){
   for(let k of [-2,4])line(X(0),Y(k),X(6),Y(k),d,2,[7,6])
 }
 const f=ramp(u,.02,.75)
 const end=plot(t=>fun(t),0,6,195,i===5?a+'5e':a,6,i===0?f:1,i!==5)
 if(i===0)mark(...end,a)
 else for(let j of [1,3,5])mark(...fun(j),j===3?d:a)
 if(i===2){
   arrow(X(3),Y(1),X(3),Y(-2)+9,d,5,16,f)
   math('3',X(3)+29,Y(-.4),30,d)
 }
 if(i===3||i===4){
   line(X(1),334,X(5),334,b,4)
   for(let k of [1,5])line(X(k),323,X(k),350,b,4)
   text('T = 4',X(3),304,26,b)
 }
 if(i===5){
   plot(t=>fun(t,f),0,6,195,b,6)
   arrow(X(0),315,X(1),315,b,5,15,f)
   mark(...fun(f,f),b)
 }
 math(['Hoch und tief','c = 1','A = 3','T = 4','ω = π/2','t₀ = 1'][i],360,802,39,b)
}
function fixpunkt({i,u,t,a,b,d,white,sub,ink,text,math,line,grid,arrow,plot,box,mark,layer}){
 grid()
 const f=ramp(u,.04,.75),root=.7390851332,y=i===0||i===5?727:575,scale=i===0||i===5?372:237
 const X=x=>148+412*x,Y=v=>y-scale*v
 const curve=x=>[X(x),Y(Math.cos(x))],g=x=>[X(x),Y(Math.cos(x)-x)]
 for(let x=0;x<=1.01;x+=.25)line(X(x),319,X(x),728,white+'22',2)
 for(let h of [0,.5,1])line(X(0),Y(h),X(1),Y(h),white+'26',2)
 arrow(100,Y(0),621,Y(0),sub,2,12);arrow(X(0),733,X(0),302,sub,2,12)
 for(let x of [0,1])text(x,X(x)-10,y+32,26,sub)
 text('x',615,y+33,27,sub)
 if(i===0||i===5){
   plot(curve,0,1,145,a,6,1,true)
   line(X(0),Y(0),X(1),Y(1),b,5)
   const p=i===0?f:root
   if(i===5){
     line(X(p),Y(p),X(p),y,d,3,[6,7])
     line(X(p),Y(p),X(0),Y(p),d,3,[6,7])
     text('0,739',X(p),y+33,24,d)
   }
   mark(...curve(p),a);mark(X(p),Y(p),b)
   text('cos x',246,Y(1)-29,30,a);text('x',X(1)+25,Y(1),31,b)
 }else{
   plot(g,0,1,142,a,6,i===1?f:1,true)
   if(i===2)for(let k of [0,1]){
     mark(...g(k),k?d:b)
     text(k?'−0,46':'+1',X(k)+(k?-42:47),g(k)[1]+(k?36:-25),26,k?d:b)
   }
   if(i===3||i===4){
     const x=i===3?.08+.84*f:lerp(.5,root,f)
     const [px,py]=g(x),m=(-Math.sin(x)-1)*scale/412
     line(px-58,py+58*m,px+58,py-58*m,d,4)
     mark(px,py,b)
   }
 }
 const msg=['Zwei Kurven','Ihre Differenz','Vorzeichenwechsel','Überall negative Steigung','Start bei 0,5','Schnittpunkt (0,739 ∣ 0,739)'][i]
 text(msg,360,809,31,i===5?d:white)
}
module.exports={skalar,jordan,zielmenge,wellenbild,fixpunkt}
