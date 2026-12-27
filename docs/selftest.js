// A voluntary one-pass quiz. The regular Stream stays intact while this is open.
// The test has no timer and stores no additional personal data on the device.
import {dateKey, matches} from './engine.js'

export class SelfTest {
  constructor(lessons,previous,day=dateKey()){
    const valid=Array.from(new Map(lessons.filter(l=>l.quiz&&matches(l,'pruefung')).map(l=>[l.id,l])).values())
    const manual=valid.filter(l=>matches(l,'mathe')),cas=valid.filter(l=>l.unit==='cas')
    this.list=[]
    while(manual.length||cas.length){
      if(manual.length)this.list.push(manual.shift())
      if(cas.length)this.list.push(cas.shift())
    }
    if(!this.list.length)throw Error('Keine Prüfungsfragen')
    this.ids=this.list.map(l=>l.id)
    this.answers=new Map()
    this.previous=previous
    this.index=0
    this.date=day
    this.filter='all'
  }
  get current(){return this.ids[this.index]}
  get prev(){return this.ids[this.index-1]}
  get next(){return this.ids[this.index+1]}
  go(n){
    this.index=Math.max(0,Math.min(this.ids.length-1,this.index+n))
    return this.current
  }
  record(id,pick){
    if(id!==this.current||this.answers.has(id)||!Number.isInteger(pick)||pick<0||pick>2)return false
    this.answers.set(id,pick)
    return true
  }
  get label(){return 'Test · '+(this.index+1)+' von '+this.ids.length}
  get results(){
    const right=[],wrong=[],skipped=[]
    for(const l of this.list){
      const choice=this.answers.get(l.id)
      if(choice===undefined)skipped.push(l)
      else if(choice===l.quiz.correct)right.push(l)
      else wrong.push(l)
    }
    return {right,wrong,skipped}
  }
}
