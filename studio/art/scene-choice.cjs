const {pi,tau,sat,lerp,ease,ramp,num}=require('./paint.cjs')
function sitzplan({i,t,u,age,intro,grid,radial,layer,arc,dot,box,line,text,math,badge,arrow,white,sub,ink,a,b,d}){
  grid()
  const colors=[a,b,d,'#ffb4da']
  const orders=['ABCD','ABDC','CABD','DABC','CDAB','DCAB']
  function group(s,x,y,size,show,rev=0){
    const step=size*1.17
    if(show){
      let j=Math.min(s.indexOf('A'),s.indexOf('B'))
      box(x+j*step-step*.58,y-size*.72,step*2.15,size*1.44,15,a+'1c',a,3)
    }
    for(let k=0;k<4;k++){
      let m=s.charCodeAt(k)-65
      let X=x+k*step,Y=y
      if(m<2&&rev){
        X+=step*(m===0?1:-1)*rev
        Y+=size*.78*(m===0?1:-1)*Math.sin(rev*pi)
      }
      box(X-size/2,Y-size/2,size,size,12,colors[m]+'18',colors[m],2)
      text(s[k],X,Y,size*.56,colors[m],'center','display',700)
    }
  }
  if(i===3||i===5){
    for(let k=0;k<6;k++){
      const n=k%2,Y=388+144*Math.floor(k/2),X=104+n*310
      layer(.13+.87*sat(8*u-k),()=>group(orders[k],X,Y,54,true,i===5?ramp(u,.11,.73):0))
    }
    badge(i===3?'6 Reihenfolgen':'6 + 6 = 12',360,800,a,26)
    return
  }
  const sets=['ACDB','CADB','ABDC','CDAB','BACD','DCAB']
  const order=i===0?'ACDB':i===1?sets[Math.min(5,Math.floor(u*6))]:'ABCD'
  group(order,157,539,115,i>=2,i===4?ramp(u,.06,.87):0)
  if(i===0)badge('A + B',360,335,a)
  if(i===1){
    for(let j=0;j<4;j++)math(4-j,157+j*135,699,49,white)
    for(let j=0;j<3;j++)math('·',224+j*135,698,44,sub)
  }
  if(i===2)badge('1 Block + 2 Einzelne',360,765,d,25)
  if(i===4)badge('2 Möglichkeiten',360,799,d,25)
}
function demorgan({i,u,t,age,grid,box,line,text,math,badge,layer,arc,mark,dot,radial,white,sub,ink,a,b,d}){
 grid()
 const rows=[[1,1],[0,1],[1,0],[0,0]]
 let n=i===0?Math.min(3,Math.floor(4*u)):i===1?0:i===2?1:i===3?u<.52?2:3:Math.min(3,Math.floor(4*u))
 let [A,B]=rows[n],on=!(A&&B)
 for(let k=0;k<2;k++){
   let x=144+145*k,one=rows[n][k]
   text('AB'[k],x,325,31,sub,'center','mono')
   box(x-48,370,96,65,33,one?a+'52':'#28314a',one?a:sub,2)
   dot(x+(one?16:-16),402,25,one?a:sub,true)
   text(one,x+(one?16:-16),402,24,ink,'center','mono')
 }
 if(on)radial(535,381,99,d+'70')
 dot(535,382,44,on?d:'#121b32',on)
 arc(535,382,44,0,tau,on?d:sub,3)
 if(on)for(let k=0;k<8;k++){let c=Math.cos(k*pi/4),s=Math.sin(k*pi/4);line(535+c*59,382+s*59,535+c*69,382+s*69,d,4)}
 text('A',131,510,25,sub,'center','mono')
 text('B',247,510,25,sub,'center','mono')
 text('¬(A ∧ B)',398,510,26,white,'center','math')
 if(i>=4)text('¬A ∨ ¬B',565,510,26,white,'center','math')
 for(let j=0;j<4;j++){
   const Y=571+65*j,color=j===n?white:sub
   box(73,Y-29,577,56,11,j===n?a+'29':ink+'90',j===n?a:null)
   const [x,y]=rows[j],val=Number(!(x&&y))
   for(let [X,V] of [[131,x],[247,y],[398,val],[565,val]]){
     if(X===565&&i<4)continue
     if(X===398&&i===0)math('?',X,Y,28,d)
     else text(V,X,Y,29,X>300&&val?d:color,'center','mono')
   }
 }
}
function pascal({i,u,t,age,grid,arc,dot,box,line,text,math,badge,layer,arrow,white,sub,ink,a,b,d}){
 grid()
 const rows=[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]
 const P=(m,k)=>[360+106*(k-m/2),334+m*101]
 let shown=i===0?0:i===1?4*u:i===2?1+2*ramp(u,0,.8):4
 if(i===0){
   for(let k=0;k<4;k++)math('(a + b)',144+144*k,439,38,white)
   const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],sel=pairs[Math.min(5,Math.floor(6*u))]
   for(let k=0;k<4;k++){
     const chosen=sel.includes(k)
     arrow(144+144*k,486,144+144*k,565,chosen?a:b,4,13)
     math(chosen?'b':'a',144+144*k,624,65,chosen?a:b)
   }
   badge('a²b²',360,766,a,29)
   return
 }
 const row=i>=3?4:Math.floor(shown)
 const target=i>=3?2:1
 for(let k of [target-1,target])if(row>1)line(...P(row-1,k),...P(row,target),d,4)
 for(let m=0;m<rows.length;m++){
   for(let k=0;k<=m;k++){
     if(m>row||i===1&&k!==0&&k!==m)continue
     const [X,Y]=P(m,k),hot=m===row&&k===target&&i>1,parent=i>1&&m===row-1&&(k===target||k===target-1)
     const col=hot?d:parent?a:sub
     dot(X,Y,37,ink);arc(X,Y,37,0,tau,col,3)
     if(hot||parent)dot(X,Y,34,col+'30',true)
     math(hot&&i===3&&u<.65?'?':rows[m][k],X,Y,39,col)
   }
 }
 if(i===5)badge('4 über 2',360,820,a,21)
}
module.exports={sitzplan,demorgan,pascal}
