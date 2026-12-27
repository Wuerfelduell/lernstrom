const {sat,ease,tau}=require('./paint.cjs')
// The tap rectangles in docs/film-quiz.js use these same frame coordinates.
const rows=[402,541,680]
function lines(p,str,w,max,size,min,face='body',weight=600){
  for(let px=size;px>=min;px--){
    const parts=[]
    let segment=''
    for(const word of str.split(' ')){
      const choice=(segment?segment+' ':'')+word
      if(p.width(choice,px,face,weight)>w&&segment){parts.push(segment);segment=word}
      else segment=choice
    }
    parts.push(segment)
    if(parts.length<=max)return {parts,px}
  }
  throw Error('Shorten quiz copy for '+p.lesson.id+' / '+str)
}
function makeQuiz(p,sheet){
  const {c,lesson,a,b,d,white,sub,ink,text,box,arc,dot,line,pathLine,layer}=p
  const q=lesson.quiz
  const title=lines(p,q.prompt,610,3,53,35,'display',700)
  const ask=lines(p,q.question,603,3,32,25)
  const answer=lines(p,q.solution,603,3,32,25)
  const mint='#65f7cc'
  return s=>{
    c.drawImage(sheet,0,0)
    const shown=s>=q.reveal,progress=sat((s-q.askEnd)/(q.reveal-q.askEnd)),how=ease((s-q.reveal)/.35)
    const x=360
    const cap=(copy,mid,face,weight,tone,gap)=>{
      const h=copy.px+gap
      copy.parts.forEach((v,j)=>text(v,x,mid+(j-(copy.parts.length-1)/2)*h,copy.px,tone,'center',face,weight,615))
    }
    text(shown?'AUFLÖSUNG':'KURZQUIZ',360,166,25,shown?mint:a,'center','mono',500)
    cap(title,285,'display',700,white,7)
    for(let k=0;k<3;k++){
      const y=rows[k],correct=shown&&k===q.correct,col=correct?mint:shown?sub:a
      layer(shown&&!correct?.53:sat(1+s*3),()=>{
        box(56,y,608,115,23,correct?'#143d38':'#111c31',correct?mint:'#495974',correct?4:2)
        box(85,y+24,67,67,18,correct?mint:'#233149')
        text('ABC'[k],118,y+57,35,correct?ink:col,'center','mono',600)
        const formula=lesson.unit==='cas'&&/==|:=|[\[\]]/.test(q.choices[k])
        text(q.choices[k],184,y+57,41,white,'left',formula?'mono':'body',600,405)
        if(correct){
          dot(620,y+57,21*how,mint)
          layer(how,()=>pathLine([[610,y+57],[618,y+65],[631,y+49]],ink,5))
        }else arc(620,y+57,15,0,tau,'#97a9c380',3)
      })
    }
    if(!shown){
      const dur=q.reveal-q.askEnd
      const clock=Math.max(1,Math.ceil(q.reveal-Math.max(s,q.askEnd)))
      const thinking=s>=q.askEnd
      const time=thinking?String(clock)+' s':'A · B · C'
      const caption=thinking?'Deine Antwort?':'Wähle eine Antwort'
      const clr=progress<.67?a:d
      box(130,851,460,8,4,'#62749452')
      box(130,851,460*(1-progress),8,4,clr)
      text(caption,129,927,32,white,'left','body',600,355)
      text(time,590,927,32,clr,'right','mono',500,141)
    }else{
      text('Richtig ist '+ 'ABC'[q.correct],360,861,29,mint,'center','mono',500)
      text(q.note,360,944,44,white,'center','body',700,611)
    }
    cap(shown?answer:ask,1090,'body',600,'#e3ebfa',11)
  }
}
module.exports={makeQuiz,rows}
