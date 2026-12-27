const test=require('node:test')
const assert=require('node:assert/strict')
const {lessons,units}=require('../studio/catalog.cjs')
const {round,Stream,dateKey,yesterday,streak,matches,initial,sanitize,recordAnswer,shuffle}=require('../docs/engine.js')
const {exercise}=require('../docs/practice.js')
test('Daily self-test uses one finite pass, accepts a single pick per film and keeps the feed separate',()=>{
 const {SelfTest}=require('../docs/selftest.js')
 const {todaySet}=require('../docs/rounds.js')
 const day='2026-03-29'
 const ids=todaySet(lessons,day).ids
 const list=ids.map(id=>lessons.find(l=>l.id===id))
 const previous={stream:new Stream(lessons,'pruefung',day)}
 const feedId=previous.stream.current
 const t=new SelfTest([...list,...list,lessons.find(l=>l.unit==='mech')],previous,day)
 assert.equal(t.prev,undefined)
 assert.deepEqual(t.list.map(l=>l.unit==='cas'),[false,true,false,true,false])
 assert.deepEqual(new Set(t.ids),new Set(ids))
 assert.equal(t.record(t.next,1),false)
 assert.equal(t.record(t.current,-1),false)
 const q=t.list[0].quiz
 assert.equal(t.record(t.current,q.correct),true)
 assert.equal(t.record(t.current,(q.correct+1)%3),false)
 t.go(1)
 assert.equal(t.record(t.current,(t.list[1].quiz.correct+1)%3),true)
 t.go(-1)
 assert.equal(t.record(t.current,q.correct),false)
 t.go(200)
 assert.equal(t.index,4)
 assert.equal(t.next,undefined)
 assert.deepEqual(t.results.right,[t.list[0]])
 assert.deepEqual(t.results.wrong,[t.list[1]])
 assert.deepEqual(t.results.skipped,t.list.slice(2))
 const retry=new SelfTest(t.results.wrong,t.previous,day)
 assert.equal(retry.current,t.ids[1])
 assert.equal(retry.next,undefined)
 assert.equal(retry.record(retry.current,0),true)
 assert.equal(previous.stream.current,feedId)
 assert.equal(previous.stream.index,0)
 assert.throws(()=>new SelfTest([],previous))
})
const {searchIndex,related}=require('../docs/topics.js')
test('Worksheet numbers resolve exactly without confusing fractions or nearby tasks',()=>{
 const {worksheets,sheetMatch,sets}=require('../docs/rounds.js')
 const active=lessons.filter(l=>l.quiz)
 const matches=searchIndex(active,units)
 for(const [k,sheet] of worksheets.entries()){
   assert.deepEqual(sheetMatch('Blatt '+(k+1)).ids,sets[k].ids)
   for(const t of sheet)for(const text of [
     t.sheet+'.'+t.number, 'Blatt '+t.sheet+' · Aufgabe '+t.number,
     'Übungsblatt 0'+t.sheet+' Aufg. '+t.number,'B'+t.sheet+' A'+t.number]){
     assert.equal(sheetMatch(text)?.title,t.title,text)
     assert.deepEqual(new Set(active.filter(matches(text)).map(l=>l.id)),new Set(t.ids),text)
   }
 }
 for(const math of ['1/2','0.5','3.14','x^2','3.1x','x − 7.4','tan','b²'])assert.equal(sheetMatch(math),null)
 for(const missing of ['Blatt 8','Blatt 1 Aufgabe 10','7.11'])assert.equal(active.filter(matches(missing)).length,0)
})
test('Task numbers are stable, cover all seven practice sheets and filter offline',()=>{
 const {sections,worksheets,availableSets}=require('../docs/rounds.js')
 const active=lessons.filter(l=>l.quiz)
 const ids=new Set(active.map(l=>l.id))
 assert.deepEqual(worksheets.map(s=>s.length),[8,11,11,11,11,10,9])
 const all=availableSets(sections[0],active)
 assert.equal(new Set(worksheets.flat().map(t=>t.key)).size,71)
 for(const [i,tasks] of worksheets.entries())for(const [j,t] of tasks.entries()){
   assert.equal(t.number,j+1);assert.equal(t.sheet,i+1)
   assert.ok(t.title&&t.ids.length>=2&&t.ids.every(id=>ids.has(id)&&all[i].ids.includes(id)))
   assert.equal(new Set(t.ids).size,t.ids.length)
   assert.deepEqual(all[i].tasks[j],t)
 }
 const offline=availableSets(sections[0],active.filter(l=>l.id==='jordan')).flatMap(s=>s.tasks)
 assert.ok(offline.some(t=>t.sheet===3&&t.number===11))
 assert.ok(offline.every(t=>t.ids.length===1&&t.ids[0]==='jordan'))
})
test('Study rounds cover the full active catalogue, respect downloads and refresh daily',()=>{
 const {sets,sections,availableSets,todaySet}=require('../docs/rounds.js')
 const active=lessons.filter(l=>l.quiz)
 const ids=new Set(active.map(l=>l.id))
 assert.deepEqual(new Set(sets.flatMap(s=>s.ids)),ids)
 for(const s of sets)assert.equal(new Set(s.ids).size,s.ids.length,s.title)
 assert.equal(new Set(sets.map(s=>s.key)).size,sets.length)
 assert.equal(availableSets('Übungsblätter',active).length,7)
 assert.equal(availableSets('Mathe I',active).length,30)
 assert.equal(availableSets('Mechanik',active).length,10)
 assert.equal(availableSets('Werkstoffkunde',active).length,5)
 const one=active.filter(l=>l.id==='gauss')
 for(const group of sections){
   for(const s of availableSets(group,one))assert.deepEqual(s.ids,['gauss'])
   assert.deepEqual(availableSets(group,[]),[])
 }
 assert.deepEqual(todaySet(one).ids,['gauss'])
 assert.deepEqual(todaySet(active.filter(l=>l.unit==='mech')).ids,[])
 const cas=active.filter(l=>l.unit==='cas')
 const manual=active.filter(l=>matches(l,'mathe'))
 assert.equal(todaySet(cas).ids.length,5)
 let last
 for(let i=1;i<=90;i++){
   const day=dateKey(new Date(2027,0,i)),s=todaySet(active,day)
   assert.deepEqual(s,todaySet(active,day))
   assert.notDeepEqual(s.ids,last)
   assert.equal(new Set(s.ids).size,5)
   assert.equal(cas.filter(l=>s.ids.includes(l.id)).length,2)
   assert.equal(manual.filter(l=>s.ids.includes(l.id)).length,3)
   last=s.ids
 }
})
test('Playlist links contain only public IDs and survive missing items or stale bookmarks',()=>{
 const {mixLink,readMix}=require('../docs/engine.js')
 const ids=new Set(['gauss','rang','produkt'])
 assert.equal(mixLink(['gauss','gauss']),'#clip/gauss')
 assert.equal(mixLink(['gauss','rang'],'fremd'),'#mix/gauss,rang')
 assert.deepEqual(readMix(mixLink(ids,'rang'),ids),{ids,first:'rang',incomplete:false})
 assert.deepEqual(readMix('#mix/gauss,alt,gauss/alt',ids),{ids:new Set(['gauss']),first:null,incomplete:true})
 for(const raw of ['../rang','gauss,%20','gauss,unbekannt/produkt','gauss,,rang','fremd','gauss/gauss/gauss','gauss,q=a','gauss,'+'r'.repeat(4096)]){
   assert.equal(readMix('#mix/'+raw,ids),null,raw)
 }
})
test('Exercise answers keep Mathematica decimal syntax and use German decimals for units',()=>{
 for(let i=0;i<80;i++){
   const exact=exercise({id:'genau'},'2027-01-03',i)
   assert.match(exact.choices[1],/^1\.\/\d+$/)
   const phase=exercise({id:'hebelregel'},'2027-01-03',i)
   assert.ok(phase.choices.every(v=>/^\d+(,5)? %$/.test(v)))
 }
})
test('Every animated clip has a unique renderer, including archived clips',()=>{
 const fs=require('node:fs'),path=require('node:path')
 const dir=path.join(__dirname,'../studio/art')
 const drawn=new Set()
 for(const name of fs.readdirSync(dir).filter(n=>/^scene-.*\.cjs$/.test(n))){
   for(const [id,fn] of Object.entries(require(path.join(dir,name)))){
     assert.equal(typeof fn,'function',id)
     assert.equal(drawn.has(id),false,'Duplicate renderer for '+id)
     drawn.add(id)
   }
 }
 assert.deepEqual([...drawn].sort(),lessons.map(l=>l.id).sort())
})
test('Related videos and search alternate notation, with no links out of the selected pool',()=>{
 const active=lessons.filter(l=>l.quiz)
 const search=searchIndex(active,units)
 const ids=q=>active.filter(search(q)).map(l=>l.id)
 for(const query of ['Gauß','gauss','LGS','Zeilenumformung'])assert.ok(ids(query).includes('gauss'),query)
 assert.ok(ids('x^2').includes('extrem'))
 assert.ok(ids('√2').includes('newton'))
 for(const l of active){
   const list=related(l,active,{},'2027-01-03')
   assert.ok(list.length>0&&list.length<=3&&!list.some(m=>m.id===l.id),l.id)
   assert.equal(new Set(list.map(m=>m.id)).size,list.length)
   assert.deepEqual(related(l,[l],{},'2027-01-04'),[])
 }
})
test('Every active clip includes a self-contained question, pause and explanation',()=>{
 for(const l of lessons.filter(l=>!['mm','chem'].includes(l.unit))){
   const q=l.quiz
   assert.ok(q&&q.choices.length===3&&q.choices[q.correct]&&q.prompt&&q.note&&q.solution,l.id)
   assert.equal(new Set(q.choices).size,3)
   assert.ok(q.start>=l.scenes.at(-1).end&&q.reveal-q.askEnd>=3.7&&q.duration>q.reveal+3)
   assert.ok(Math.abs(l.seconds-q.start-q.duration)<.01)
 }
})
test('A complete daily pass has every lesson exactly once, with sane cycle transitions',()=>{
 for(const f of ['all','pruefung','mathe',...Object.keys(units)]){
  const pool=lessons.filter(l=>matches(l,f))
  if(!pool.length)continue
  for(let day=1;day<=30;day++){
    const date=dateKey(new Date(2027,0,day)),xs=round(lessons,f,date)
    assert.deepEqual(xs,round(lessons,f,date))
    assert.deepEqual([...xs].sort(),pool.map(l=>l.id).sort())
    const queue=new Stream(lessons,f,date)
    for(let i=0;i<pool.length*3+12;i++){
      assert.ok(queue.current&&queue.next)
      if(pool.length>1)assert.notEqual(queue.current,queue.next)
      const current=queue.current;queue.go(1);assert.equal(queue.prev,current)
    }
  }
 }
 assert.notDeepEqual(round(lessons,'all','2027-01-02'),round(lessons,'all','2027-01-03'))
})
test('Reshuffling really starts a new round and preserves search results',()=>{
 for(const f of ['all','mathe','m1','mech','pruefung','cas']){
   const subset=lessons.filter(l=>matches(l,f)&&l.quiz)
   let s=new Stream(subset,f,'2026-04-04')
   for(let j=0;j<20;j++){
     s.go(1)
     const next=s.reshuffled()
     if(subset.length>1)assert.notEqual(s.current,next.current)
     assert.deepEqual(next.ids.slice(0,subset.length).sort(),subset.map(l=>l.id).sort())
     assert.equal(next.prev,undefined)
     s=next
   }
 }
})
test('Sharable link plays first exactly once. No runaway history.',()=>{
 for(const l of lessons){
  const s=new Stream(lessons,'all','2026-12-27',l.id)
  assert.equal(s.current,l.id)
  assert.equal(new Set(s.ids.slice(0,lessons.length)).size,lessons.length)
  for(let j=0;j<600;j++)s.go(1)
  assert.ok(s.ids.length<170+lessons.length)
 }
})
test('Exam filter includes both formats. One-subject offline sets always advance.',()=>{
 const L=lessons.filter(l=>!['mm','chem'].includes(l.unit))
 const questions=round(L,'pruefung','2027-01-03')
 assert.ok(questions.some(id=>L.find(l=>l.id===id).unit==='cas'))
 assert.ok(questions.every(id=>matches(L.find(l=>l.id===id),'pruefung')))
 assert.ok(matches(L.find(l=>l.id===questions[0]),'mathe'))
 for(const l of L)assert.deepEqual(round([l],'all','2027-01-01'),[l.id])
})
test('Dates handle leap days and daylight changes using local time',()=>{
 assert.equal(yesterday('2024-03-01'),'2024-02-29')
 assert.equal(yesterday('2026-03-30'),'2026-03-29')
 assert.equal(yesterday('2027-01-01'),'2026-12-31')
 assert.equal(streak(['2026-12-30','2026-12-31'],'2027-01-01'),2)
 assert.equal(streak(['2026-12-30','2026-12-31'],'2027-01-02'),0)
})
test('Invalid imports are ignored and the retry flag clears on a correct answer',()=>{
 const s=initial(),id=lessons[0].id
 s.saved=[id,id,'<script>'];s.days=['2024-02-31','invalid']
 s.settings.speed=1000;s.settings.filter='all";';s.settings.think=true
 recordAnswer(s,id,false,0,'2026-12-26')
 assert.equal(s.answers[id].review,true)
 recordAnswer(s,id,true,0,'2026-12-27')
 const v=sanitize(s,lessons)
 assert.deepEqual(v.saved,[id]);assert.deepEqual(v.days,['2026-12-26','2026-12-27'])
 assert.equal(v.settings.speed,1);assert.equal(v.settings.filter,'all')
 assert.equal(v.settings.think,true)
 assert.equal(sanitize({version:1,settings:{think:'false'}},lessons).settings.think,false)
 assert.deepEqual(v.answers[id],{total:2,right:1,idx:0,review:false,pending:[]})
 recordAnswer(v,id,false,0)
 recordAnswer(v,id,true,1)
 assert.deepEqual(v.answers[id].pending,[0])
 assert.throws(()=>sanitize({version:4},lessons))
})
test('Every exercise has three distinct answers and every scene has voice and content',()=>{
 assert.equal(lessons.length,new Set(lessons.map(l=>l.id)).size)
 for(let lesson of lessons){
   assert.match(lesson.id,/^[a-z0-9-]+$/)
   assert.ok(units[lesson.unit])
   assert.ok(lesson.seconds>=15&&lesson.seconds<=150)
   assert.ok(lesson.questions.length>=2)
   assert.ok(exercise(lesson,'2027-01-01',0),lesson.id+' needs a practice variant')
   let end=0
   for(const scene of lesson.scenes){
     assert.ok(scene.start>=end&&scene.end>scene.start&&scene.end<lesson.seconds,lesson.id)
     assert.ok(scene.formula&&scene.speech)
     end=scene.end
   }
   for(const q of lesson.questions.concat(Array.from({length:200},(_,i)=>exercise(lesson,'2027-01-01',i))).filter(Boolean)){
     assert.ok(q.q&&q.why)
     assert.equal(new Set(q.choices).size,3,lesson.id+' '+q.q)
     assert.deepEqual(shuffle(q.choices).sort(),[...q.choices].sort())
   }
 }
})
