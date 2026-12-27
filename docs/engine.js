export function dateKey(d=new Date()){
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
export function yesterday(date){
  const d=new Date(date+'T12:00:00')
  d.setDate(d.getDate()-1)
  return dateKey(d)
}
export function streak(days,date=dateKey()){
  let current=days.includes(date)?date:yesterday(date),len=0
  const seen=new Set(days)
  while (seen.has(current)) {len++; current=yesterday(current)}
  return len
}
export function randomFrom(seed){
  let x=1779033703
  for(const s of seed)x=Math.imul(x^s.charCodeAt(0),3432918353)
  return ()=>{
    x=(x+0x6D2B79F5)|0
    let z=Math.imul(x^x>>>15,1|x)
    z^=z+Math.imul(z^z>>>7,61|z)
    return ((z^z>>>14)>>>0)/4294967296
  }
}
export function shuffle(items,rng=Math.random){
  const list=items.slice()
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(rng()*(i+1))
    ;[list[i],list[j]]=[list[j],list[i]]
  }
  return list
}
export function matches(lesson,filter){
  const manual=/^m[1-9]$/.test(lesson.unit)
  return filter==='all'||lesson.unit===filter||(filter==='mathe'&&manual)||(filter==='pruefung'&&(manual||lesson.unit==='cas'))
}
// A playlist link contains only public film IDs, never a search, title or progress.
export function mixLink(ids,first=''){
  const list=[...new Set(ids)]
  if(list.length===1)return '#clip/'+list[0]
  return '#mix/'+list.join(',')+(list.includes(first)?'/'+first:'')
}
export function readMix(hash,known){
  if(hash.length>4096||!hash.startsWith('#mix/'))return null
  const [values,current,...rest]=hash.slice(5).split('/')
  const names=values.split(',')
  if(rest.length||names.some(s=>!/^[a-z0-9-]+$/.test(s))||current&&!names.includes(current))return null
  const ids=new Set(names.filter(s=>known.has(s)))
  if(!ids.size)return null
  return {ids,first:ids.has(current)?current:null,incomplete:ids.size!==new Set(names).size}
}
// Spread less frequent subjects throughout the queue, while avoiding a run
// of the same maths unit when others are still available.
function mix(pool){
  const math=pool.filter(l=>matches(l,'mathe')),cas=pool.filter(l=>l.unit==='cas')
  const others=pool.filter(l=>!matches(l,'pruefung'))
  const groups=[math,cas,others],size=groups.map(g=>g.length),ordered=[]
  const countdown=[math.length?0:Infinity,...[cas,others].map((g,k)=>g.length?(k ? .68 : .27)*pool.length/g.length:Infinity)]
  while(ordered.length<pool.length){
    const n=countdown.indexOf(Math.min(...countdown)),g=groups[n]
    const first=g.findIndex(l=>l.unit!==ordered.at(-1)?.unit)
    ordered.push(...g.splice(Math.max(0,first),1))
    countdown[n]=g.length?countdown[n]+pool.length/size[n]:Infinity
  }
  return ordered
}
export function round(lessons,filter,date,cycle=0,last=''){
  const rng=randomFrom([date,filter,cycle].join('/'))
  const pool=shuffle(lessons.filter(l=>matches(l,filter)),rng)
  if(!pool.length)return []
  const ordered=['all','pruefung','mathe'].includes(filter)?mix(pool):pool
  if(ordered[0].id===last&&ordered.length>1){
    const j=Math.max(1,ordered.findIndex(x=>x.id!==last&&matches(x,'mathe')))
    ;[ordered[0],ordered[j]]=[ordered[j],ordered[0]]
  }
  return ordered.map(l=>l.id)
}
export class Stream{
  constructor(lessons,filter='all',date=dateKey(),first=null,cycle=0,last=''){
    this.list=lessons;this.date=date;this.filter=filter;this.cycle=cycle;this.index=0
    this.ids=round(this.list,filter,date,cycle,last)
    if(!this.ids.length)throw Error('Keine Videos im Filter')
    if(first&&this.ids.includes(first))this.ids=[first,...this.ids.filter(id=>id!==first)]
    this.extend()
  }
  get current(){return this.ids[this.index]}
  get next(){return this.ids[this.index+1]}
  get prev(){return this.ids[this.index-1]}
  reshuffled(){
    return new Stream(this.list,this.filter,this.date,null,this.cycle+1,this.current)
  }
  extend(){
    if(this.ids.length-this.index<3){
      this.ids.push(...round(this.list,this.filter,this.date,++this.cycle,this.ids.at(-1)))
    }
  }
  go(n){
    this.index=Math.max(0,Math.min(this.ids.length-1,this.index+n))
    if(this.index>160){this.ids.splice(0,100);this.index-=100}
    this.extend()
    return this.current
  }
}
export const cleanText=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('ß','ss').replaceAll('−','-')
export const secondsText=t=>Math.floor((t||0)/60)+':'+String(Math.floor((t||0)%60)).padStart(2,'0')
export const initial=()=>({version:1,saved:[],days:[],seen:{},answers:{},film:{},history:[],settings:{advance:true,speed:1,muted:true,filter:'all',loop:false,think:false}})
export const speeds=[.75,1,1.25,1.5,1.75,2]
export function sanitize(src,lessons){
  if(!src||src.version!==1)throw Error('Ungültiges Format')
  const s=initial(),ids=new Set(lessons.map(l=>l.id)),units=new Set(lessons.map(l=>l.unit).concat(['all','mathe','pruefung']))
  const arr=x=>Array.isArray(x)?x:[]
  const validDay=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&dateKey(new Date(x+'T12:00:00'))===x
  const count=x=>Number.isSafeInteger(x)&&x>=0&&x<1e8?x:0
  s.saved=[...new Set(arr(src.saved).filter(k=>ids.has(k)))]
  s.days=[...new Set(arr(src.days).filter(validDay))].sort().slice(-3660)
  s.history=[...new Set(arr(src.history).filter(k=>ids.has(k)))].slice(0,100)
  for(const id of ids){
    if(validDay(src.seen?.[id]))s.seen[id]=src.seen[id]
   const film=src.film?.[id]
   if(count(film?.total)>0)s.film[id]={total:film.total,right:Math.min(count(film.right),film.total),review:film.review===true}
    const ans=src.answers?.[id]
    if(ans&&count(ans.total)>0){
      const max=lessons.find(l=>l.id===id).questions.length
      const idx=Math.min(count(ans.idx),max)
      const pending=[...new Set(arr(ans.pending).filter(k=>Number.isInteger(k)&&k>=0&&k<=max))]
      if(ans.review===true&&!pending.length)pending.push(idx)
      s.answers[id]={total:count(ans.total),right:Math.min(count(ans.total),count(ans.right)),review:pending.length>0,idx,pending}
      if(pending.includes(max)&&validDay(ans.variant?.day))s.answers[id].variant={day:ans.variant.day,n:count(ans.variant.n)}
    }
  }
  const opts=src.settings||{}
 for(const key of ['advance','muted','loop','think'])if(typeof opts[key]==='boolean')s.settings[key]=opts[key]
  if(speeds.includes(opts.speed))s.settings.speed=opts.speed
  if(units.has(opts.filter))s.settings.filter=opts.filter
  if(s.settings.loop)s.settings.advance=false
  return s
}
export function activeDay(state,day=dateKey()){
  if(!state.days.includes(day))state.days.push(day)
}
export function recordAnswer(state,id,ok,idx,day=dateKey(),variant=null){
  const x=state.answers[id]||{total:0,right:0}
  x.total++
  x.right+=Number(ok)
  const pending=new Set(x.pending||[])
  if(ok)pending.delete(idx)
  else pending.add(idx)
  if(variant){if(ok)delete x.variant;else x.variant=variant}
  x.pending=[...pending]
  x.review=x.pending.length>0
  x.idx=idx
  state.answers[id]=x
  activeDay(state,day)
}
export function recordFilm(state,id,ok,day=dateKey()){
  const prev=state.film[id]||{total:0,right:0}
  state.film[id]={total:prev.total+1,right:prev.right+Number(ok),review:!ok}
  activeDay(state,day)
}
