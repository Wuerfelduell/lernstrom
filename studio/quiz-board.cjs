const {createCanvas}=require('@napi-rs/canvas')
const {makeFrame}=require('./art/compose.cjs')
const {lessons}=require('./catalog.cjs')
const fs=require('node:fs'),path=require('node:path')
const slug=process.argv[2]
const list=lessons.filter(l=>l.quiz&&l.quiz.track==='quiz-'+slug)
const board=createCanvas(list.length*207,736),c=board.getContext('2d')
list.forEach((l,j)=>{
  let f=makeFrame(l),q=l.quiz
  for(const [k,t] of [q.start+q.askEnd+1,q.start+q.reveal+1].entries())
    c.drawImage(f(t),207*j,368*k,207,368)
})
fs.mkdirSync(path.join(__dirname,'out'),{recursive:true})
fs.writeFileSync(path.join(__dirname,'out','quiz-'+slug+'.jpg'),board.toBuffer('image/jpeg',96))
