const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function extrem({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark}){
 grid()
 const charts=i===0||i===5?[2,3]:[i<3?2:3]
 for(const [j,n] of charts.entries()){
  const single=charts.length===1,C=n===2?a:b
  const X=single?360:j===0?201:519,Y=n===2?652:553,k=single?188:102,h=single?90:78
  const P=x=>[X+k*x,Y-h*x**n]
  if(!single)box(X-145,355,290,417,20,'#060d1922',C+'4d',1.8)
  math('x'+(n===2?'²':'³'),X,single?336:401,44,C)
  arrow(X-1.29*k,Y,X+1.29*k,Y,sub,2,11)
  arrow(X,n===2?Y+53:Y+174,X,n===2?Y-183:Y-130,sub,2,11)
  plot(P,-1.23,1.23,104,C,6,i===0?ramp(u,.02,.78):1,true)
  const x=i===1||i===3?lerp(-1.01,1.01,ramp(u,.05,.95)):0
  const [U,V]=P(x),slope=-n*x**(n-1)*h/k
  const m=single?74:55
  if(i!==0||u>.35){
   line(U-m,V-slope*m,U+m,V+slope*m,d,5)
   mark(U,V,d)
  }
  if(i===1||i===3)badge('Steigung = '+num(n*x**(n-1),2),360,799,d,24)
  if(i===2||i===4||i===5){
    for(const s of [-1,1])badge(s<0&&n===2?'−':'+',X+s*k*.77,single?791:734,C,32)
    if(i===5)text(n===2?'Minimum':'Terrassenpunkt',X,810,28,C)
  }
 }
}
function newton({i,u,t,grid,box,line,pathLine,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark,clip}){
 grid()
 const zoom=ramp(t,21.8,24.5),scaleX=lerp(365,2250,zoom),scaleY=lerp(125,846,zoom)
 const P=(x,y)=>[lerp(249,231,zoom)+scaleX*(x-1.414),lerp(650,657,zoom)-scaleY*y]
 const f=x=>x*x-2,g=x=>P(x,f(x)),q=17/12
 clip(62,321,596,446,()=>{
  arrow(73,650+7*zoom,646,650+7*zoom,sub,2.4,14)
  plot(g,.87,2.23,200,a,6,i===0?ramp(u,0,.68):1,true)
  const nt=(x,x2,frac,n)=>{
   const [X,Y]=g(x),[U,V]=P(x,0),[A,B]=P(x2,0)
   line(X,Y,U,V,sub,2,[7,7])
   if(frac>0){
     line(X+.43*(X-A),Y+.43*(Y-B),lerp(X,A,frac),lerp(Y,B,frac),b,5)
     mark(lerp(X,A,frac),lerp(Y,B,frac),b,7)
   }
   if(frac===1){
     mark(A,B,d,9)
     line(X,Y,A,B,b,4)
     if(n===0&&i===3||n===1&&i===4){
       arrow(X,Y,U,V,d,3,14);arrow(U,V,A,B,d,3,14)
       badge(n===0?'−2':'−0,25',U+57,(V+Y)*.5,d,21)
     }
   }
   mark(X,Y,a)
  }
  if(i>=1)layer(1-zoom,()=>nt(2,1.5,ramp(t,11.3,16),0))
  if(i>=4)nt(1.5,q,ramp(t,24.5,27.2),1)
  if(i===0||i>=5)mark(...P(Math.SQRT2,0),a,6)
 })
 if(i===0){badge('√2 = ?',302,753,b,32);math('x² − 2',379,388,44,a)}
 else if(i<=3){
   text('2',P(2,0)[0],693,27,sub)
   if(i>=2)text('1,5',P(1.5,0)[0],693,27,b)
   badge(i===1?'Start bei 2':i===2?'Steigung 4':'Schritt −0,5',360,799,b)
 }else{
   text('1,5',P(1.5,0)[0],698,27,sub)
   if(i===4)badge('VERGRÖSSERT',247,361,a,22)
   if(i>=5){text('1,4167',P(q,0)[0]+32,705,25,d);badge('√2 ≈ 1,4142',360,364,a,28)}
   badge(i===4?'Steigung 3':i===5?'Fehler < 0,003':'Wiederholen',360,798,b)
 }
}
function ableitung({i,u,t,intro,grid,box,line,text,math,badge,layer,arrow,white,sub,ink,a,b,d,plot,mark}){
 grid()
 const code=(s,y,c=white,w=37)=>text(s,360,y,w,c,'center','mono',500,551)
 const wrong=i===1
 const stack=(s,y,c,caption)=>{
  text(caption,360,y-85,24,c,'center','mono',500)
  box(66,y-52,588,104,17,'#0d1629',c+'b0',2)
  code(s,y,c)
 }
 if(i===0){
   stack('x^3 - 2 x',440,a,'AUSDRUCK')
   for(const [j,s] of ['D[ … , x]','/. x -> 2'].entries()){
    const X=200+j*320
    arrow(360,511,X,610,j===0?b:d,4,13,ramp(u,.14,.77))
    box(X-139,635,278,98,17,'#0d1629',j===0?b:d,2)
    text(s,X,683,33,j===0?b:d,'center','mono',500)
   }
   return
 }
 stack(wrong?'2^3 - 2*2':i<=3?'D[x^3 - 2 x, x]':'3 x^2 - 2  /. x -> 2',428,wrong?d:a,wrong?'ZU FRÜH EINGESETZT':i<=3?'1   ABLEITEN':'2   ERSETZEN')
 arrow(360,498,360,573,sub,4,17,ramp(u,.03,.43))
 layer(ramp(u,.16,.51),()=>{
   if(i===2){
    box(95,629,530,99,15,a+'14',a,2)
    code('D[Ausdruck, Variable]',678,a,33)
   }else stack(wrong?'D[4, 2]':i===3?'3 x^2 - 2':i===4?'3*2^2 - 2':'10',685,wrong?d:b,wrong?'2 IST KEINE VARIABLE':i===3?'ABLEITUNG':i===4?'EINGESETZT':'STEIGUNG')
 })
 if(wrong)layer(ramp(u,.52,.73),()=>line(266,719,440,648,d,6))
}
module.exports={extrem,newton,ableitung}
