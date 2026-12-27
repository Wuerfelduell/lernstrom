const { tools, createCanvas, tau, sat, lerp, ease, ramp } = require('./paint.cjs')
const { units } = require('../catalog.cjs')
const {makeQuiz}=require('./quiz.cjs')
const fs = require('node:fs'),path=require('node:path')
const animations = Object.assign({}, ...fs.readdirSync(__dirname).filter(n=>n.startsWith('scene-')&&n.endsWith('.cjs')).map(n=>require('./'+n)))
function balanced(title,pen){
  const words=title.split(' ')
  if (title.length<18) return [title]
  let best=Infinity,out
  for(let i=1;i<words.length;i++){
    const lines=[words.slice(0,i).join(' '), words.slice(i).join(' ')]
    const widths=lines.map(s=>pen.width(s,60,'display',700))
    let score=Math.abs(widths[0]-widths[1])+(widths[0]<widths[1]?20:0)
    if(score<best){best=score;out=lines}
  }
  return out
}
function base(lesson){
  const sheet=createCanvas(720,1280), p=tools(sheet.getContext('2d'),lesson)
  const {c,a,b,d,white,sub,g1,g2,line,dot,text,radial}=p
  c.fillStyle='#080d19';c.fillRect(0,0,720,1280)
  radial(30,175,820,g1+'fa');radial(645,740,700,g2+'cc')
  radial(322,530,350,'#060c1b65')
  let seed=lesson.id.split('').reduce((sum,ch)=>sum+ch.charCodeAt(0),0)
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  for(let k=0;k<110;k++){
    let x=rand()*720,y=rand()*940
    if(x<55||x>655||y<260||y>835)dot(x,y,.5+rand()*1.25,'#d7eaff30')
  }
  const lines=balanced(lesson.title,p)
  const sizes=lines.map(s=>Math.min(64,622/p.width(s,64,'display',700)*64)),size=Math.min(...sizes)
  const unit=units[lesson.unit]
  line(50,90,77,90,a,7)
  text(unit[1].toUpperCase(),94,90,23,a,'left','mono',500,485)
  const marker=String(unit[3]).padStart(2,'0')
  text('LS / '+marker,669,90,20,sub,'right','mono',500,114)
  lines.forEach((s,i)=>text(s,47,lines.length===1?184:161+i*69,size,white,'left','display',700,626))
  // Give the captions the same contrast across all the palettes.
  const g=c.createLinearGradient(0,850,0,1280)
  g.addColorStop(0,'#080d1900');g.addColorStop(.62,'#080d19d6');g.addColorStop(1,'#080d19')
  c.fillStyle=g;c.fillRect(0,850,720,430)
  return sheet
}
function makeFrame(lesson,scale=1){
  const canvas=createCanvas(Math.round(720*scale),Math.round(1280*scale))
  const c=canvas.getContext('2d'),p=tools(c,lesson),sheet=base(lesson)
  const drawQuiz=lesson.quiz&&makeQuiz(p,base({...lesson,title:''}))
  if(typeof animations[lesson.id]!=='function')throw new Error('Missing art for '+lesson.id)
  c.scale(scale,scale)
  const {a,b,d,sub,ink,white,layer,box,line,text,dot}=p
  const captions=lesson.scenes.map(s=>{
    for(let sz=33;sz>=25;sz--){
      let parts=[],line=''
      for (let word of s.speech.split(' ')) {
        const test=line?line+' '+word:word
        if (p.width(test,sz,'body',600)>595 && line){parts.push(line);line=word}
        else line=test
      }
      if(line)parts.push(line)
      if(parts.length<=3)return {parts,sz}
    }
    throw new Error('Caption needs a shorter cue in '+lesson.id+': '+s.speech)
  })
  return t=>{
    if(drawQuiz&&t>=lesson.quiz.start){
      drawQuiz(t-lesson.quiz.start)
      return canvas
    }
    c.drawImage(sheet,0,0)
    const scenes=lesson.scenes, i=Math.max(0,scenes.findLastIndex(s=>t>=s.start-.23)),s=scenes[i]
    const age=t-s.start+.23, dur=s.end-s.start+.5, u=sat(age/dur), intro=ease((age+.04)/.52)
    c.save()
    animations[lesson.id]({...p,t,i,u,age,dur,intro,s})
    c.restore()
    const n=scenes.length, gap=9, total=198, step=(total+gap)/n
    for(let k=0;k<n;k++){
      const left=360-total/2+k*step
      box(left,868,step-gap,5,2.5,'#dae9fa2e')
      if(k<=i)box(left,868,(step-gap)*(k<i?1:Math.max(.09,u)),5,2.5,k===i?a:'#aebad8')
    }
    const isCode=lesson.unit==='cas'
    layer(i===0?1:.4+.6*intro,()=>{
      const size=isCode?46:56
      text(s.formula,360,952+12*(1-intro),size,i===n-1?a:white,'center',isCode?'mono':'math',isCode?500:400,606)
    })
    let {parts,sz}=captions[i]
    parts.forEach((v,j)=>text(v,360,1102+(j-(parts.length-1)/2)*(sz+12),sz,'#e3ebfa','center','body',600,604))
    return canvas
  }
}
module.exports={makeFrame,animations}
