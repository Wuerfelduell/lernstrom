import {icon as ic} from './icons.js'
import {makePlayer} from './player.js'
import {dateKey, secondsText, Stream, streak, sanitize, initial, shuffle, activeDay, recordAnswer, recordFilm, matches, randomFrom, readMix, mixLink} from './engine.js'
import {exercise} from './practice.js'
import {searchIndex,related} from './topics.js'
import {sections,sets,todaySet,availableSets,sheetMatch} from './rounds.js'
import {SelfTest} from './selftest.js'
const $=id=>document.getElementById(id)
const storeName='lernstrom-v1'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
let toastTimer
function notice(msg){
  const el=$('toast');clearTimeout(toastTimer)
  if($('sheet').open){$('sheet').append(el);el.style.bottom='22px'}
  else{document.body.append(el);el.style.bottom=''}
  el.textContent=msg;el.hidden=false
  toastTimer=setTimeout(()=>{el.hidden=true},2500)
}
async function boot(){
 const params=new URLSearchParams(location.search)
 const explicit=params.get('v')
 const catalog=await fetch('./library.json?v='+(/^[a-f0-9]{16}$/.test(explicit)?explicit:dateKey()),{cache:'no-cache'})
 if(!catalog.ok)throw Error('Katalog')
 let connected=navigator.onLine&&!catalog.headers.has('X-Lernstrom-Offline')
 const lib=await catalog.json()
 if(explicit){
   params.delete('v')
   const left=params.toString()
   history.replaceState(null,'',location.pathname+(left?'?'+left:'')+location.hash)
 }
 const {lessons,units,palettes}=lib
 const searchFor=searchIndex(lessons,units)
 const allLessons=lessons.concat(lib.archive||[])
 const byId=new Map(lessons.map(l=>[l.id,l]))
 const mediaURL=l=>new URL('./media/'+l.id+'.mp4?v='+l.rev,location.href).href
 const posterURL=l=>new URL('./posters/'+l.id+'.webp?v='+l.rev,location.href).href
 const cardsURL=l=>new URL('./cards/'+l.id+'.webp?v='+l.cardRev,location.href).href
 const storageBytes=l=>l.bytes+(l.cardBytes||0)+(l.posterBytes||0)
 const cacheKey='lernstrom-saved-v1'
 let onlyLocal=false
 async function available(localOnly=onlyLocal){
   if(connected&&!localOnly)return lessons
   if(!('caches' in window))return []
   try{
     const keys=new Set((await (await caches.open(cacheKey)).keys()).map(k=>k.url))
     return lessons.filter(l=>keys.has(mediaURL(l))&&keys.has(posterURL(l))&&keys.has(cardsURL(l)))
   }catch{return []}
 }
 let playable=await available()
 const pool=()=>playable.length?playable:lessons
 const hasVideo=k=>pool().some(l=>matches(l,k))
 const isMath=l=>matches(l,'mathe')||l.unit==='cas'||l.unit==='plus'
 const unit=l=>units[l.unit], accent=l=>palettes[unit(l)[2]][0]
 const filters={all:'Alle Fächer',pruefung:'Beide Prüfungen',mathe:'Mathe I',...Object.fromEntries(Object.entries(units).map(([k,v])=>[k,v[1]]))}
 const primaryFilters=['all','pruefung','mathe',...Object.keys(units).filter(k=>!/^m[1-9]$/.test(k))]
 let state=initial(),warn=false
 try{const x=localStorage.getItem(storeName);if(x)state=sanitize(JSON.parse(x),allLessons)}catch{warn=true}
 if(!filters[state.settings.filter])state.settings.filter='all'
 const sheet=$('sheet'),content=$('content')
 let mode='',tab='method',listFilter='all',search='',currentQuiz,order,lastFocused,offlineBusy=false,imported=null,step=0
 const linkId=()=>location.hash.replace(/^#(?:clip\/)?/,'')
 const first=byId.get(linkId())
 let filter=state.settings.filter
 if(first&&!matches(first,filter))filter='all'
 if(!hasVideo(filter))filter='all'
 let test=null
 let collection=null,listed=[],recentFirst=false,unseen=false,quizFirst=false,section=sections[0]
 function fromLink(){
   const mix=readMix(location.hash,byId)
   if(!mix)return null
   const list=pool().filter(l=>mix.ids.has(l.id))
   if(!list.length)return null
   const group=sets.find(s=>s.ids.length===mix.ids.size&&s.ids.every(id=>mix.ids.has(id)))
   collection={label:group?.title||'Auswahl · '+list.length,ids:mix.ids,linked:true}
   if(mix.incomplete||list.length<mix.ids.size)notice('Einige Videos sind gerade nicht verfügbar.')
   return new Stream(list,'all',dateKey(),mix.first)
 }
 let stream=fromLink()||new Stream(pool(),filter,dateKey(),first?.id)
 function collectionName(){
   return collection?.label||filters[stream.filter]
 }
 function listForStream(){
   if(!collection)return pool()
   const clips=pool().filter(l=>collection.ids.has(l.id))
   if(clips.length)return clips
   collection=null
   return pool()
 }
 const now=()=>byId.get(stream.current)
 const saved=id=>state.saved.includes(id)
 const totals=()=>lessons.flatMap(l=>[state.answers[l.id],state.film[l.id]]).filter(Boolean).reduce((s,a)=>({right:s.right+a.right,total:s.total+a.total}),{right:0,total:0})
 const needsRetry=l=>state.answers[l.id]?.review||state.film[l.id]?.review
 const countWrong=()=>lessons.filter(needsRetry).length
 const seenCount=()=>lessons.filter(l=>state.seen[l.id]).length
 async function connectionChanged(event){
   if(event)connected=navigator.onLine
   const next=await available()
   if(onlyLocal&&!next.length){
     onlyLocal=false
     if(connected)next.push(...lessons)
   }
   playable=next
   if(test){
     if(connected&&!$('error').hidden&&!sheet.open)showClip()
     else {updateFilters();notes()}
     if(event)notice(connected?'Wieder online':offlineText())
     return
   }
   const current=now(),filter=hasVideo(stream.filter)?stream.filter:'all'
   stream=new Stream(listForStream(),filter,dateKey(),current.id)
   if(stream.current!==current.id||!$('error').hidden&&connected)showClip()
   else{$('prev').disabled=true;updateFilters();notes()}
   if(mode==='topics'||mode==='saved')browse(mode)
   if(mode==='rounds'||mode==='task')rounds(section,true)
   if(event)notice(connected?(onlyLocal?'Weiter mit Downloads':'Wieder online'):offlineText())
 }
 async function localFeed(){
   if(offlineBusy)return
   const next=await available(!onlyLocal)
   if(!next.length){notice('Speichere zuerst ein Video für unterwegs.');return}
   if(sheet.open)close(false)
   restoreFeed()
   onlyLocal=!onlyLocal
   collection=null
   playable=next
   stream=new Stream(pool(),'all',dateKey(),now().id)
   showClip()
   notice(onlyLocal?'Nur Downloads · '+next.length:'Alle Videos sind wieder verfügbar.')
 }
 function offlineText(){
   return playable.length?'Offline · '+playable.length+(playable.length===1?' Video verfügbar':' Videos verfügbar'):'Offline · Erklärungen und Quiz bleiben verfügbar.'
 }
 function save(){
   try{localStorage.setItem(storeName,JSON.stringify(state))}
   catch{if(!warn)notice('Dauerhaftes Speichern ist in diesem Browser nicht verfügbar.');warn=true}
 }
 function watched(id){
   const today=dateKey();state.seen[id]=today;activeDay(state,today);save();sideStats()
 }
 function onStart(id){
   state.history=[id,...state.history.filter(k=>k!==id)].slice(0,100);save()
 }
 async function cachedMovie(l){
   if(!('caches' in window))return null
   try{
     const r=await (await caches.open(cacheKey)).match(mediaURL(l))
     if(!r)return null
     const file=await r.blob()
     return file.size===l.bytes?file:null
   }catch{return null}
 }
 function onFilmResult(id,ok,pick){
   if(test&&!test.record(id,pick))return
   recordFilm(state,id,ok);save();sideStats()
 }
 const player=makePlayer({state,save,move,watched,onStart,notice,cachedMovie,offline:()=>!connected,onFilmResult,questionStream:()=>quizFirst,getTest:()=>test})
 function sideStats(){
   const days=streak(state.days),cnt=seenCount()
   $('stats').innerHTML='<span class="stat-icon">'+ic('spark',22)+'</span><span><b>'+days+(days===1?' Lerntag':' Lerntage')+'</b><small>'+cnt+' von '+lessons.length+' gesehen</small></span>'
 }
 const btn=(act,body,cls='',attrs='')=>'<button data-act="'+act+'" class="'+cls+'" '+attrs+'>'+body+'</button>'
 function setup(){
   $('nav').innerHTML=[['home','feed','Feed'],['topics','topics','Themen'],['saved','save','Gemerkt'],['stats','progress','Fortschritt']].map(([key,name,label])=>btn(key,ic(name,22)+'<span>'+label+'</span>','',key==='home'?'aria-current="page"':'')).join('')
   $('settings').innerHTML=ic('gear',19)+' Einstellungen'
   $('prev').innerHTML=ic('prev',23);$('next').innerHTML=ic('next',23);$('close').innerHTML=ic('close')
   $('fullscreen').innerHTML=ic('full',19);$('share').innerHTML=ic('share',18)
   $('quiz').innerHTML=ic('quiz',18)+'Quiz'
 }
 function updateFilters(){
   if(test){
     $('pickSmall').innerHTML='<span>'+test.label+'</span>'+ic('next',15)
     $('pickSmall').title=test.label
     $('quick').innerHTML='<div class="kicker">Selbsttest</div>'+btn('testProgress',ic('quiz',17)+test.label)+btn('testEnd',ic('check',16)+'Auswerten')+btn('testReturn',ic('left',16)+'Zurück zum Feed')
     return
   }
   $('pickSmall').innerHTML='<span>'+(quizFirst?'Quiz · ':'')+(!connected?'Offline · ':onlyLocal?'Downloads · ':'')+esc(collectionName())+'</span>'+ic('next',15)
   $('pickSmall').title=collectionName()
   $('quick').innerHTML='<div class="kicker">'+(!connected?'Offline':onlyLocal?'Nur Downloads':'Im Feed')+'</div>'+(onlyLocal&&connected?btn('localFeed',ic('left',16)+'Alle Videos'):'')+primaryFilters.filter(hasVideo).map(k=>{
     const tone=k==='all'?'#86f2d3':k==='pruefung'?'#fff':k==='mathe'?'#c5a5ff':palettes[units[k][2]][0]
     const selected=!collection&&(k===stream.filter||k==='mathe'&&/^m[1-9]$/.test(stream.filter))
     return btn('choose','<span class="point" style="--dot:'+tone+'"></span>'+esc(filters[k]),'','data-key="'+k+'" aria-pressed="'+selected+'"')
   }).join('')
   if(collection)$('quick').insertAdjacentHTML('afterbegin',btn('filter',ic('shuffle',16)+'Auswahl · '+stream.list.length,'','title="'+esc(collection.label)+'"'))
   $('quick').insertAdjacentHTML('beforeend',quizToggle(''))
 }
 function quizToggle(cls='ghost wide'){
   if(test)return btn('testProgress',ic('quiz',17)+test.label,cls)
   return btn('questionStream',ic(quizFirst?'feed':'quiz',17)+(quizFirst?'Ganze Videos ansehen':'Quiz-Feed starten'),cls,'aria-pressed="'+quizFirst+'"')
 }
 function setQuizButton(){
   if(test){
     $('quiz').innerHTML=ic('quiz',18)+(test.index+1)+' / '+test.list.length
     $('quiz').setAttribute('aria-label',test.label+' · Teststand öffnen')
     $('quiz').dataset.act='testProgress'
     return
   }
   $('quiz').innerHTML=ic(quizFirst?'feed':'quiz',18)+(quizFirst?'Video':'Quiz')
   $('quiz').setAttribute('aria-label',quizFirst?'Quiz-Feed verlassen und ganzes Video ansehen':'Zur Frage im Video')
   $('quiz').dataset.act=quizFirst?'questionStream':'filmquiz'
 }
 function toggleQuestionStream(){
   if(test){testPanel();return}
   if(sheet.open)close(false)
   quizFirst=!quizFirst
   setQuizButton();updateFilters()
   if(quizFirst){
     playQuiz()
     notice('Jeder Clip startet mit der Frage. Mit „Video“ kommst du zurück.')
   }else{
     player.inFilm.reset(now())
     if(player.video.readyState>0){player.seekTo(0);player.start()}
     else showClip()
     notice('Wieder im ganzen Video')
   }
 }
 function updateSave(){
   const active=saved(now().id)
   $('save').innerHTML=ic('save',18,active)+(active?'Gemerkt':'Merken')
   $('save').setAttribute('aria-pressed',String(active))
   $('save').setAttribute('aria-label',active?'Aus der Merkliste entfernen':'Video merken')
 }
 function row(l){
   const seen=state.seen[l.id],fav=saved(l.id),review=needsRetry(l)
   const tag=unit(l)[1]
   return btn('open','<span class="thumb"><img loading="lazy" src="'+esc(posterURL(l))+'" alt=""><span>'+secondsText(l.seconds)+'</span></span><span class="lesson-copy"><b>'+esc(l.heading)+'</b><small>'+esc(tag)+(seen?ic('check',15):'')+(fav?ic('save',13,true):'')+(review?' · Wiederholen':'')+'</small></span>'+ic('right',18),'lesson-row','data-id="'+l.id+'"')
 }
 function switcher(l){
   const math=isMath(l)
   const left=math?'Rechenweg':'Erklärung',right=math?'Mathematica':'Praxis'
   const explanation=tab==='method'?'<p>'+esc(l.extra)+'</p>':'<div class="code"><span>'+esc(l.code)+'</span><span class="result">'+esc(l.answer)+'</span></div>'+(math?btn('copy',ic('copy',16)+'Befehl kopieren','link-btn'):'')
   return '<div class="segment">'+btn('tab',ic('book',17)+left,'','data-key="method" aria-pressed="'+(tab==='method')+'"')+btn('tab',ic(math?'code':'spark',17)+right,'','data-key="code" aria-pressed="'+(tab==='code')+'"')+'</div><div class="guide-body">'+explanation+'</div>'
 }
 function notes(){
   if(test){
     const l=now()
     const items=test.list.map((x,j)=>'<div class="test-preview'+(j===test.index?' current':'')+'"><span>'+(j+1)+'</span>'+esc(x.heading)+'</div>').join('')
     $('notes').innerHTML='<header><span class="kicker">'+test.label+' · '+(l.unit==='cas'?'Mathematica':'Handrechnung')+'</span><h1>'+esc(l.heading)+'</h1><p>Die Frage läuft im Video. Tippe auf eine Antwort oder drücke 1, 2 oder 3. Die erste gewertete Antwort zählt.</p></header><div>'+items+'</div>'+btn('testProgress',ic('quiz',17)+'Zum Teststand','ghost wide')
     $('notes').scrollTop=0
     return
   }
   const l=now()
   $('notes').innerHTML='<header><span class="kicker">'+ic('spark',15)+esc(l.level)+' · '+esc(unit(l)[1])+'</span><h1>'+esc(l.heading)+'</h1><p>'+esc(l.idea)+'</p></header><div>'+switcher(l)+btn('guide','Zum Videotext '+ic('arrow',17),'link-btn')+'</div><div class="upnext"><span class="kicker">Als Nächstes</span>'+row(byId.get(stream.next))+'</div><div class="keyhint"><kbd>↑</kbd><kbd>↓</kbd> Video wechseln</div>'
   $('notes').scrollTop=0
 }
 function showClip(dir=0){
   const l=now()
   document.documentElement.style.setProperty('--accent',accent(l))
   document.title=l.heading+' · Lernstrom'
   $('share').setAttribute('aria-label',test?'Täglichen Selbsttest teilen':'Video teilen')
   $('now').textContent=l.title
   $('prev').disabled=!stream.prev
   $('guide').innerHTML=ic('book',18)+(isMath(l)?'Rechenweg':'Erklärung')
   setQuizButton()
   updateSave();updateFilters();notes();sideStats()
   const fragment=test?'#selbsttest':collection?.linked?mixLink(collection.ids,l.id):'#clip/'+l.id
   history.replaceState(null,'',location.pathname+location.search+fragment)
   player.load(l,dir)
 }
 function move(n){
   if(sheet.open)return
   if(test&&n>0&&!test.next){testPanel(true);return}
   if(!test&&stream.date!==dateKey())checkDay()
   if(n<0&&!stream.prev){notice('Hier beginnt dein Feed. Wische nach oben.');return}
   stream.go(n);showClip(Math.sign(n))
 }
 function jump(id){
   if(!byId.has(id))return
   if(!pool().includes(byId.get(id))){notice('Dieses Video ist nicht offline gespeichert.');return}
   if(sheet.open)close(false)
   if(test){
     restoreFeed()
     if(id===stream.current){showClip();return}
   }
   if(id===stream.current){player.start();return}
   if(id===stream.next){move(1);return}
   if(collection&&!collection.ids.has(id))collection=null
   const filter=matches(byId.get(id),stream.filter)?stream.filter:'all'
   stream=new Stream(listForStream(),filter,dateKey(),id)
   showClip(1)
 }
 function choose(k,reshuffle=false){
   if(!filters[k]||!hasVideo(k)){notice('In diesem Thema ist kein Video offline gespeichert.');return}
   if(sheet.open)close(false)
   restoreFeed()
   if(reshuffle){
     stream=stream.reshuffled()
     showClip(1)
     return
   }
   collection=null
   stream=new Stream(pool(),k,dateKey())
   state.settings.filter=k;save();showClip(1)
 }
 function startSelection(kind){
   const subset=listed.filter(l=>pool().includes(l))
   if(!subset.length)return
   restoreFeed()
   const label=mode==='topics'?(unseen?'Ungesehen · ':'Suche · ')+(search.trim().slice(0,64)||filters[listFilter]):mode==='saved'?'Gemerkt':'Wiederholen'
   const exercise=mode==='topics'&&sheetMatch(search)
   if(kind==='quiz'||kind==='video')quizFirst=kind==='quiz'
   collection={label:exercise?.label||label,ids:new Set(subset.map(l=>l.id)),linked:!!exercise}
   close(false)
   stream=new Stream(subset,'all',dateKey(),null,0,now().id)
   showClip(1)
   notice(subset.length===1?'Ein Video ausgewählt':subset.length+' Videos in deiner Auswahl')
 }
 function modal(key,title,html,keep=false){
   const y=keep?content.scrollTop:0
   if(!sheet.open){
     lastFocused=document.activeElement
     player.modalPause()
     sheet.showModal()
   }
   mode=key;$('modalTitle').textContent=title
   content.innerHTML=html;content.scrollTop=y
   if(!keep)$('close').focus({preventScroll:true})
 }
 function close(play=true){
   if(!sheet.open)return
   if(test&&play&&mode==='testDone'){endTest();return}
   sheet.close();mode='';imported=null
   lastFocused?.focus?.({preventScroll:true});player.resume(play)
 }
 function guide(keep=false){
   const l=now()
   const cue=s=>btn('cue','<span>'+secondsText(s.start)+'</span><span><b>'+esc(s.formula)+'</b>'+esc(s.speech)+'</span>','cue','data-time="'+s.start+'"')
   const answers=l.quiz?.choices.map((choice,j)=>'<li'+(l.quiz.correct===j?' class="correct"':'')+'>'+esc(choice)+(l.quiz.correct===j?' '+ic('check',16):'')+'</li>').join('')
   const tail=l.quiz?btn('filmquiz',ic('quiz',18)+'Quiz im Video · '+secondsText(l.quiz.start),'ghost wide')+'<details class="solution"><summary>Auflösung nachlesen</summary><h3>'+esc(l.quiz.prompt)+'</h3><ol type="A">'+answers+'</ol><p>'+esc(l.quiz.solution)+'</p></details>':''
   const more=related(l,pool(),state.seen,dateKey())
   const links=more.length?'<hr><h3>Passende Videos</h3>'+more.map(row).join(''):''
   modal('guide',l.heading,'<p>'+esc(l.idea)+'</p>'+btn('steps',ic('feed',18)+'Schritt für Schritt','ghost wide')+switcher(l)+'<hr><div class="pair"><h3>Im Video</h3>'+btn('quiz',ic('quiz',16)+'Extra-Quiz','link-btn')+'</div>'+l.scenes.map(cue).join('')+tail+btn('quiz','Weiterüben '+ic('arrow',19),'primary wide')+links,keep)
 }
 function steps(index=0){
   const l=now(),len=l.scenes.length
   step=Math.max(0,Math.min(len-1,index))
   const s=l.scenes[step]
   const actions='<div class="step-actions">'+btn('backstep',ic('left',16)+'Zurück','ghost',step===0?'disabled':'')+
      (step===len-1?btn('cardquiz','Zum Quiz '+ic('quiz',16),'primary'):btn('nextstep','Weiter '+ic('right',16),'primary'))+'</div>'
   const slide='<div class="step-visual" aria-hidden="true"><img src="'+esc(cardsURL(l))+'" style="width:'+100*len+'%;transform:translateX('+(-100*step/len)+'%)" alt=""></div>'
   const position='<div class="pair">'+btn('guide',ic('book',15)+'Übersicht','link-btn')+'<span class="kicker">Schritt '+(step+1)+' / '+len+'</span></div>'
   const play=$('error').hidden?btn('cue',ic('play',15,true)+'Video ab '+secondsText(s.start),'link-btn','data-time="'+s.start+'"'):''
   modal('steps',l.heading,position+slide+'<div class="step-detail" aria-live="polite"><strong>'+esc(s.formula)+'</strong><p>'+esc(s.speech)+'</p></div>'+actions+play)
   const img=content.querySelector('.step-visual img')
   const hideMissing=()=>{img.parentElement.hidden=true}
   img.addEventListener('error',hideMissing)
   if(img.complete&&!img.naturalWidth)hideMissing()
   let start
   const pane=img.parentElement
   pane.addEventListener('touchstart',ev=>{start=ev.touches[0].clientX},{passive:true})
   pane.addEventListener('touchend',ev=>{
     const dx=ev.changedTouches[0].clientX-start
     if(Math.abs(dx)>48)steps(step-Math.sign(dx))
   },{passive:true})
 }


 function chips(keys,action,selected){
   return '<div class="chips">'+keys.filter(hasVideo).map(k=>btn(action,esc(filters[k]),'chip','data-key="'+k+'" aria-pressed="'+(k===selected)+'"')).join('')+'</div>'
 }
 function rememberGroup(ids){
   const fresh=ids.filter(id=>byId.has(id)&&!saved(id))
   if(fresh.length){
     state.saved=[...new Set([...fresh,...state.saved])]
     save();updateSave();notes()
   }
   return fresh.length
 }
 function testButton(daily=todaySet(pool())){
   if(test)return btn('testProgress',ic('quiz',17)+'Zum laufenden Selbsttest','ghost wide')
   if(!daily.ids.length)return ''
   const n=daily.ids.length
   return btn('selfTest',ic('quiz',17)+'Selbsttest · '+n+(n===1?' Frage':' Fragen'),'ghost wide test-start','data-day="'+dateKey()+'"')
 }
 function dailyTest(day=dateKey()){
   const list=todaySet(pool(),day).ids.map(id=>byId.get(id))
   if(!list.length){notice('Aktuell sind keine Prüfungsfragen verfügbar.');return false}
   startTest(list)
   return true
 }
 function startTest(list){
   if(!list.length){notice('Aktuell sind keine Fragen verfügbar.');return}
   const previous=test?.previous||{stream,collection,quizFirst}
   if(sheet.open)close(false)
   test=new SelfTest(list,previous)
   stream=test;collection=null;quizFirst=true
   showClip(1)
   notice('Nach der Frage hast du Zeit. Tippe auf A, B oder C.')
 }
 function restoreFeed(){
   if(!test)return
   const old=test.previous
   test=null;collection=old.collection;quizFirst=old.quizFirst
   const list=listForStream(),filter=hasVideo(old.stream.filter)?old.stream.filter:'all'
   const same=old.stream.list.length===list.length&&old.stream.list.every(l=>list.includes(l))
   stream=same&&old.stream.date===dateKey()?old.stream:new Stream(list,filter,dateKey(),old.stream.current)
 }
 function endTest(){
   if(!test)return
   if(sheet.open)close(false)
   restoreFeed()
   showClip(-1)
 }
 function testPanel(done=false){
   if(!test)return
   const {right,wrong,skipped}=test.results
   const metric=(value,label,cls)=>'<div class="metric '+cls+'"><strong>'+value+'</strong><span>'+label+'</span></div>'
   const total=right.length+wrong.length
   let html='<div class="metric-grid test-result">'+metric(right.length,'Richtig','hit')+metric(wrong.length,'Falsch','miss')+metric(skipped.length,done?'Ausgelassen':'Offen','skip')+'</div>'
   const message=!done?'Das Video wartet nach der Frage. Tippe auf A, B oder C. Die erste gewertete Antwort zählt. Mit Play hörst du die Lösung auch ohne Antwort.':
     total===0?'Du hast keine Filmfrage beantwortet. Ausgelassene Fragen zählen nicht als Fehler.':
     right.length===test.list.length?'Alle Fragen richtig gelöst!':
     right.length+' von '+total+' beantworteten Fragen richtig.'+(skipped.length?' Ausgelassene Fragen zählen nicht als Fehler.':'')
   html+='<p class="small">'+message+'</p>'
   if(done){
     if(wrong.length)html+=btn('testErrors',ic('redo',17)+'Nur Fehler wiederholen','primary wide')
     if(skipped.length)html+=btn('testOpen',ic('quiz',17)+'Ausgelassene üben',(wrong.length?'ghost':'primary')+' wide')
     html+=btn('testReturn',ic('left',17)+'Zurück zum Feed',(!wrong.length&&!skipped.length?'primary':'ghost')+' wide')
   }else{
     html+=btn('close',ic('play',16,true)+'Test fortsetzen','primary wide')+
       btn('testEnd',ic('check',16)+'Jetzt auswerten','ghost wide')+
       btn('testReturn',ic('left',16)+'Zum Feed zurück','link-btn')
   }
   html+='<div class="test-list">'
   for(const [j,l] of test.list.entries()){
     const choice=test.answers.get(l.id),answered=choice!==undefined,ok=choice===l.quiz.correct
     const cls=answered?(ok?'hit':'miss'):'skip'
     const verdict=answered?(ok?'Richtig':'Falsch'):(done?'Ausgelassen':'Offen')
     const part=l.unit==='cas'?'Mathematica':'Handrechnung'
     const heading='<span class="test-number">'+(j+1)+'</span><span class="test-name"><small>'+part+'</small><b>'+esc(l.heading)+'</b></span><span class="verdict">'+verdict+'</span>'
     if(answered){
       const answer=ok?'':'<p class="small">Deine Wahl war '+esc(l.quiz.choices[choice])+'.</p>'
       html+='<details class="test-question '+cls+'"><summary>'+heading+ic('next',16)+'</summary><div><b>'+esc(l.quiz.prompt)+'</b>'+answer+'<p class="small"><strong>Richtig ist '+esc(l.quiz.choices[l.quiz.correct])+'.</strong> '+esc(l.quiz.solution)+'</p></div></details>'
     }else html+='<div class="test-question skip"><div class="test-row">'+heading+'</div></div>'
   }
   html+='</div>'
   if(done)html+=btn('testReplay',ic('redo',17)+'Ganzen Test wiederholen','ghost wide')
   modal(done?'testDone':'testProgress',done?'Dein Ergebnis':test.label,html)
 }
 function rounds(group=section,keep=false){
   if(!sections.includes(group))return
   section=group
   const available=pool()
   const data=availableSets(group,available)
   const day=dateKey(),daily=todaySet(available,day)
   const card=(s,quick=false)=>{
     const vids=s.ids.map(id=>byId.get(id))
     const seconds=vids.reduce((sum,l)=>sum+l.seconds,0)
     const seen=vids.filter(l=>state.seen[l.id]).length,allSaved=vids.every(l=>saved(l.id))
     const tag='data-key="'+s.key+'"'+(quick?' data-day="'+day+'"':'')
     const stat=vids.length+(vids.length===1?' Video':' Videos')+' · '+secondsText(Math.round(seconds))+' min · '+seen+' gesehen'
     const menu=btn('playRound',ic('play',15,true)+'Videos','primary',tag)+btn('quizRound',ic('quiz',17)+'Quiz','ghost',tag)+
       btn('markRound',ic('save',17,allSaved),'ghost',tag+' aria-label="'+(allSaved?'Alle Videos gemerkt':'Alle Videos dieser Runde merken')+'"'+(allSaved?' disabled':''))
     const tasks=s.tasks?.length?'<div class="task-list"><h3>Einzelne Aufgabe wählen</h3>'+s.tasks.map(task=>
       btn('task','<span>'+String(task.number).padStart(2,'0')+'</span><b>'+esc(task.title)+'</b>'+ic('next',16),'task-pick','data-key="'+task.key+'"')
     ).join('')+'</div>':''
     return '<details class="study-round'+(quick?' daily':'')+'"'+(quick?' open':'')+'><summary><span><b>'+esc(s.title)+'</b><small>'+stat+'</small></span>'+ic('next',16)+'</summary>'+
       (quick?'<p class="small">Die Auswahl wechselt täglich. Videos und Quiz laufen im Feed. Der Selbsttest endet mit einer Auswertung.</p>':'')+
       '<div class="round-menu">'+menu+'</div>'+(quick?'<p class="daily-titles">'+vids.map(l=>esc(l.heading)).join(' · ')+'</p>'+testButton(s):tasks||'<ul>'+vids.map(l=>'<li>'+esc(l.heading)+'</li>').join('')+'</ul>')+'</details>'
   }
   const chips=sections.map(k=>btn('section',esc(k),'chip','data-key="'+esc(k)+'" aria-pressed="'+(k===section)+'"')).join('')
   const html=btn('topics',ic('left',16)+'Alle Themen','link-btn')+
     (daily.ids.length?card(daily,true):'')+'<div class="chips">'+chips+'</div>'+
     (data.length?data.map(s=>card(s)).join(''):'<p>In diesem Bereich ist gerade kein Video verfügbar.</p>')
   modal('rounds','Lernrunden',html,keep)
 }
 function selectRound(key,el){
   if(key==='today')return todaySet(pool(),el.dataset.day)
   const options=availableSets(section,pool())
   return options.find(s=>s.key===key)||options.flatMap(s=>s.tasks).find(s=>s.key===key)
 }
 let roundScroll=0
 function taskPage(key){
   const item=selectRound(key)
   if(!item?.sheet){notice('Diese Aufgabe ist gerade nicht verfügbar.');return}
   roundScroll=content.scrollTop
   const videos=item.ids.map(id=>byId.get(id)),tag='data-key="'+key+'"',allSaved=item.ids.every(saved)
   const label='Blatt '+item.sheet+' · Aufgabe '+item.number
   const back=btn('taskBack',ic('left',16)+'Zum Übungsblatt','link-btn',tag)
   const actions=btn('playRound',ic('play',15,true)+'Videos','primary',tag)+btn('quizRound',ic('quiz',17)+'Quiz','ghost',tag)+
     btn('markRound',ic('save',17,allSaved),'ghost',tag+' aria-label="'+(allSaved?'Alle Videos gemerkt':'Videos zur Aufgabe merken')+'"'+(allSaved?' disabled':''))
   modal('task',label,back+'<h3 class="task-title">'+esc(item.title)+'</h3><p class="small">Hier übst du die Methode an eigenen Beispielen.</p><div class="round-menu">'+actions+'</div>'+videos.map(row).join(''))
 }
 function taskBack(key){
   rounds(section)
   const control=content.querySelector('[data-act="task"][data-key="'+key+'"]')
   if(control){
     control.closest('details').open=true
     content.scrollTop=roundScroll
     control.focus({preventScroll:true})
     control.scrollIntoView({block:'nearest'})
   }
 }
 function openRound(key,action,el){
   const cur=selectRound(key,el)
   if(!cur?.ids.length){notice('Diese Auswahl ist gerade nicht verfügbar.');return}
   if(action==='markRound'){
     const n=rememberGroup(cur.ids)
     el.disabled=true;el.innerHTML=ic('save',17,true);el.setAttribute('aria-label','Alle Videos gemerkt')
     notice(n===1?'Ein weiteres Video gemerkt':n+' weitere Videos gemerkt')
     return
   }
   const list=cur.ids.map(id=>byId.get(id))
   close(false)
   restoreFeed()
   quizFirst=action==='quizRound'
   collection={label:cur.sheet?'Blatt '+cur.sheet+' · Aufgabe '+cur.number:cur.title,ids:new Set(cur.ids),linked:true}
   stream=new Stream(list,'all',dateKey(),null,0,now().id)
   showClip(1)
   notice(cur.title+' · '+(quizFirst?'Quiz':'Videos'))
 }
 function filterMenu(){
   if(test){testPanel();return}
   const selection=(upgrade?btn('applyUpdate',ic('down',16)+esc($('update').textContent),'primary wide'):'')+quizToggle()+(collection?'<p class="small">'+esc(collection.linked?'Deine Auswahl':collection.label)+' · '+stream.list.length+(stream.list.length===1?' Video':' Videos')+'</p>'+btn('shareSelection',ic('link',16)+'Link zur Auswahl kopieren','ghost wide'):'')
   if(onlyLocal&&connected){
     modal('filter','Nur Downloads',selection+btn('localFeed',ic('left',18)+'Alle Videos zeigen','primary wide')+chips(primaryFilters,'choose',collection?'':stream.filter)+btn('shuffle',ic('shuffle',18)+'Neu mischen','ghost wide')+btn('settings',ic('gear',18)+'Einstellungen','link-btn'))
     return
   }
   modal('filter','Dein Feed',selection+chips(primaryFilters,'choose',collection?'':stream.filter)+'<p class="small">„Beide Prüfungen“ mischt Handrechnung und Mathematica.</p>'+btn('shuffle',ic('shuffle',18)+'Neu mischen','ghost wide')+'<hr><span class="kicker">Mathe I nach Thema</span>'+chips(Object.keys(units).filter(k=>/^m[1-9]$/.test(k)),'choose',stream.filter)+btn('settings',ic('gear',18)+'Einstellungen','link-btn'))
 }
 function browse(key='topics'){
   listFilter='all';search='';recentFirst=false;unseen=false
   const titles={topics:'Themen',saved:'Gemerkt',history:'Zuletzt angesehen',repeat:'Zum Wiederholen'}
   const header=key==='topics'?'<div class="find-group"><label class="search">'+ic('search',21)+'<input type="search" id="searchBox" placeholder="Thema oder Formel" aria-label="Videos suchen" aria-describedby="searchHelp" autocomplete="off"></label>'+btn('rounds',ic('book',17)+'Lernrunden','ghost')+'</div><div id="searchHelp">Mit <button type="button" class="task-example" data-act="example">7.4</button> findest du Blatt 7, Aufgabe 4.</div><div id="chips"></div>':''
   modal(key,titles[key],header+'<div id="listHead"></div><div id="list"></div>')
   if(key==='topics'){
     $('searchBox').addEventListener('input',e=>{search=e.target.value;refreshList()})
     $('searchBox').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)e.currentTarget.blur()})
   }
   refreshList()
 }
 function refreshList(){
   let rows=lessons,exercise=null
   if(mode==='topics'){
     const selected=primaryFilters.slice()
     const math=listFilter==='mathe'||/^m[1-9]$/.test(listFilter)
     if(math)selected.push(...Object.keys(units).filter(x=>/^m[1-9]$/.test(x)))
     const controls=chips(selected,'libraryFilter',listFilter)+
       '<div class="list-tools">'+btn('unseen',ic('check',15)+'Ungesehen','chip','aria-pressed="'+unseen+'"')+
       btn('recent',ic('clock',15)+'Neueste zuerst','chip','aria-pressed="'+recentFirst+'"')+'</div>'
     const fits=searchFor(search)
     exercise=sheetMatch(search)
     if(exercise){
       const expanded=$('chips').querySelector('details')?.open
       const desc=[filters[listFilter],unseen&&'Ungesehen',recentFirst&&'Neueste zuerst'].filter(Boolean).join(' · ')
       $('chips').innerHTML='<details class="task-filters"'+(expanded?' open':'')+'><summary>Filter · '+esc(desc)+'</summary>'+controls+'</details>'
     }else $('chips').innerHTML=controls
     rows=lessons.filter(l=>matches(l,listFilter)&&fits(l)&&(!unseen||!state.seen[l.id]))
     if(recentFirst)rows.reverse()
     else if(exercise)rows.sort((l,r)=>exercise.ids.indexOf(l.id)-exercise.ids.indexOf(r.id))
   }
   if(mode==='saved')rows=state.saved.map(id=>byId.get(id)).filter(Boolean)
   if(mode==='history')rows=state.history.map(id=>byId.get(id)).filter(Boolean)
   if(mode==='repeat')rows=lessons.filter(needsRetry)
   if((!connected||onlyLocal)&&playable.length)rows=rows.filter(l=>playable.includes(l))
   listed=rows
   if(mode==='topics')$('searchHelp').hidden=!!search.trim()
   const suffix=!rows.length?'':
     exercise?btn('byTask',ic('play',14,true)+'Videos','link-btn','data-key="video"')+btn('byTask',ic('quiz',16)+'Quiz','link-btn','data-key="quiz"'):
     mode==='topics'&&!search.trim()&&!unseen?btn('choose',ic('play',14,true)+'Im Feed öffnen','link-btn','data-key="'+listFilter+'"'):
     ['topics','repeat','saved'].includes(mode)?btn('selection',ic('play',14,true)+'Als Feed starten','link-btn'):''
   $('listHead').innerHTML='<span class="dim-label">'+rows.length+(rows.length===1?' Video':' Videos')+'</span>'+suffix
   if(exercise){
     $('listHead').insertAdjacentHTML('afterbegin','<div class="matched-task"><small>'+esc(exercise.label)+'</small><b>'+esc(exercise.title||'Keine passende Aufgabe')+'</b></div>')
   }
   const empty=exercise&&!exercise.title?['Nummer prüfen','In den Lernrunden findest du die Blätter 1 bis 7 mit allen Aufgabennummern.']:mode==='topics'?['Kein Treffer','Versuch einen anderen Suchbegriff oder wähle alle Fächer.']:mode==='saved'?['Noch nichts gemerkt','Tippe beim Video auf „Merken“. Hier findest du es später wieder.']:mode==='repeat'?['Alles erledigt','Nach einer falschen Antwort findest du hier das passende Video.']:['Noch keine Videos','Sobald du einen Clip ansiehst, erscheint er hier.']
   $('list').innerHTML=rows.length?rows.map(row).join(''):'<div class="empty">'+ic(mode==='saved'?'save':'search',32)+'<h3>'+empty[0]+'</h3><p>'+empty[1]+'</p>'+(exercise?btn('roundList','Zu den Übungsblättern','ghost'):btn('home','Zum Feed','ghost'))+'</div>'
   if(mode==='saved'&&connected){
     $('list').insertAdjacentHTML('beforebegin','<div class="row" id="downloads"></div><p id="cacheStatus" class="status" role="status"></p><progress id="downloadProgress" hidden></progress>')
     downloadOptions()
   }
 }
 // An updated film has a new versioned URL. Offer to replace just the
 // existing downloads, independently of bookmarked but unsaved movies.
 async function downloadPlan(){
   let keys=new Set()
   try{keys=new Set((await (await caches.open(cacheKey)).keys()).map(k=>k.url))}catch{}
   const paths=new Set([...keys].map(url=>url.split('?')[0]))
   const missing=[],updates=[],complete=[]
   const bytes=l=>[mediaURL(l),posterURL(l),cardsURL(l)].reduce((sum,url,j)=>
     sum+(keys.has(url)?0:[l.bytes,l.posterBytes,l.cardBytes][j]),0)
   for(const l of lessons){
     if(!bytes(l)){complete.push(l);continue}
     if(!saved(l.id))continue
     missing.push(l)
     if(paths.has(mediaURL(l).split('?')[0]))updates.push(l)
   }
   return {complete,missing,updates,bytes}
 }
 async function downloadOptions(){
   const header=$('downloads')
   if(!header)return
   const {complete:files,missing,updates,bytes}=await downloadPlan()
   if(header!==$('downloads'))return
   const done=new Set(files.map(l=>l.id))
   const mb=bytes=>(bytes/1e6).toFixed(1).replace('.',',')+' MB'
   const size=list=>mb(list.reduce((s,l)=>s+bytes(l),0))
   const upgrade=updates.length&&!onlyLocal?btn('updateFiles',ic('redo',17)+'Downloads aktualisieren · '+size(updates),'ghost',offlineBusy?'disabled':''):''
   header.innerHTML=upgrade+(missing.length>updates.length&&!onlyLocal?btn('offline',ic('down',17)+(updates.length?'Alle offline speichern':'Offline speichern')+' · '+size(missing),'ghost',offlineBusy?'disabled':''):'')+
     (files.length||onlyLocal?btn('localFeed',ic('feed',17)+(onlyLocal?'Alle Videos zeigen':'Nur Downloads abspielen'),'ghost',offlineBusy?'disabled':''):'')
   if(files.length&&!offlineBusy)$('cacheStatus').textContent=files.length+(files.length===1?' Video ist':' Videos sind')+' offline verfügbar · '+mb(files.reduce((s,l)=>s+storageBytes(l),0))
   if(upgrade&&!offlineBusy)$('cacheStatus').textContent+=(files.length?' · ':'')+updates.length+(updates.length===1?' Download hat ein Update.':' Downloads haben ein Update.')
   if(offlineBusy)$('cacheStatus').textContent='Speicherung läuft …'
   for(const el of document.querySelectorAll('#list .lesson-row')){
     if(done.has(el.dataset.id)&&!el.querySelector('.download-label'))el.querySelector('small').insertAdjacentHTML('beforeend','<span class="download-label"> · Offline</span>')
   }
 }
 function playQuiz(){
   const l=now()
   if(!l.quiz||!$('error').hidden||!connected&&!playable.length){quiz(false,true);return}
   if(sheet.open)close(false)
   if(!player.video.duration){
     const clip=l.id
     player.video.addEventListener('loadedmetadata',()=>{if(now().id===clip&&!sheet.open)playQuiz()},{once:true})
     notice('Das Video lädt gerade.')
     return
   }
   player.inFilm.reset(l)
   player.seekTo(l.quiz.start+.05)
   player.inFilm.tick()
   player.start()
 }
 function quiz(force=false,fromFilm=false){
   const l=now()
   const record=state.answers[l.id],total=record?.total||0
   let idx=record?.review&&!force?record.pending[0]:record?(record.idx+1)%(l.questions.length+1):0
   const variant=record?.variant||{day:dateKey(),n:total}
   let q=idx===l.questions.length?exercise(l,variant.day,variant.n):l.questions[idx]
   if(!q){idx=0;q=l.questions[idx]}
   const film=fromFilm&&l.quiz
   if(film)q={q:film.prompt,choices:film.choices,why:film.solution}
   currentQuiz={q,idx,done:false,id:l.id,variant:idx===l.questions.length?variant:null,film:!!film,correct:film?film.correct:0}
   // The spoken answer refers to an A/B/C letter, so keep the movie's order.
   order=film?[0,1,2]:shuffle([0,1,2],randomFrom(l.id+dateKey()+'/'+total))
   const html='<div class="pair"><span class="kicker">'+esc(l.heading)+'</span><span class="dim-label">'+(film?'Filmquiz':record?.review&&!force?'Wiederholung':idx===l.questions.length?'Extra':'Kurzquiz')+'</span></div><div class="question">'+esc(q.q)+'</div><div class="answers">'+order.map((n,k)=>btn('answer','<span>'+'ABC'[k]+'</span><span>'+esc(q.choices[n])+'</span>','option','data-idx="'+k+'"')).join('')+'</div><div id="feedback" aria-live="polite"></div>'+btn('guide',ic('book',17)+'Erklärung lesen','link-btn')
   modal('quiz',film?'Frage aus dem Video':'Teste dich',html)
 }
 function answer(k){
   if(mode!=='quiz'||currentQuiz.done||!Number.isInteger(k)||k<0||k>2)return
   if(currentQuiz.id!==now().id)return
   const ok=order[k]===currentQuiz.correct
   currentQuiz.done=true
   if(currentQuiz.film)onFilmResult(currentQuiz.id,ok,order[k])
   else{recordAnswer(state,currentQuiz.id,ok,currentQuiz.idx,dateKey(),currentQuiz.variant);save();sideStats()}
   const all=content.querySelectorAll('.option')
   all.forEach((b,j)=>{
     b.disabled=true
     if(order[j]===currentQuiz.correct){b.classList.add('right');b.firstElementChild.innerHTML=ic('check',18)}
     else if(j===k){b.classList.add('wrong');b.firstElementChild.innerHTML=ic('close',17)}
   })
   $('feedback').innerHTML='<div class="feedback '+(ok?'':'bad')+'"><strong>'+(ok?'Richtig!':'So kommst du zur Lösung')+'</strong><p>'+esc(currentQuiz.q.why)+'</p></div><div class="row">'+btn('morequiz','Weiterüben','ghost')+btn('advance','Nächstes Video '+ic('arrow',18),'primary')+'</div>'
   $('feedback').scrollIntoView({block:'nearest',behavior:'smooth'})
 }
 function stats(){
   const n=totals(),viewed=seenCount()
   const metric=(v,s)=>'<div class="metric"><strong>'+v+'</strong><span>'+s+'</span></div>'
   let html='<div class="metric-grid">'+metric(streak(state.days),'Tage in Folge')+metric(viewed,'Gesehen')+metric(n.right+'/'+n.total,'Quiz richtig')+'</div>'
   html+='<p class="small">Ein Clip zählt ab 80 % Wiedergabe. Ein Lerntag zählt auch nach einer Quizantwort.</p>'
   if(countWrong())html+=btn('repeat',ic('redo',17)+countWrong()+' zum Wiederholen','primary wide')
   html+=(test?'':testButton())+quizToggle()+'<div class="row">'+btn('history',ic('clock',18)+'Verlauf','ghost')+btn('settings',ic('gear',18)+'Einstellungen','ghost')+'</div><hr><h3>Deine Themen</h3>'
   for(const [id,unit] of Object.entries(units)){
     const pool=lessons.filter(l=>l.unit===id),v=pool.filter(l=>state.seen[l.id]).length
     html+=btn('choose',esc(unit[1])+' '+ic('right',14),'link-btn','data-key="'+id+'"')+' <span class="label">'+v+' von '+pool.length+'</span><div class="bar"><i style="width:'+(v/pool.length*100)+'%;background:'+palettes[unit[2]][0]+'"></i></div>'
   }
   modal('stats','Fortschritt',html)
 }
 function settings(){
   const toggle=(k,label,desc)=>'<label class="toggle"><span><b>'+label+'</b><small>'+desc+'</small></span><input type="checkbox" data-setting="'+k+'" '+(state.settings[k]?'checked':'')+'></label>'
   modal('settings','Einstellungen',toggle('advance','Automatisch weiter','Nach dem Ende startet der nächste Clip.')+toggle('loop','Clip wiederholen','Das gleiche Video läuft in einer Schleife.')+toggle('think','Denkpause beim Quiz','Nach der Frage wartet das Video auf deine Wahl. Mit Play kannst du die Frage überspringen.')+'<hr><h3>Deine Daten</h3><p>Merkliste, Verlauf und Quizstand bleiben in diesem Browser. Zum Gerätewechsel kannst du sie als Datei mitnehmen.</p><div class="row">'+btn('export',ic('down',17)+'Exportieren','ghost')+btn('import',ic('share',17)+'Importieren','ghost')+'<input hidden id="import" type="file" accept=".json,application/json"></div><div id="importStatus" role="status"></div><hr><h3>Offline lernen</h3><p>In „Gemerkt“ kannst du deine Videos für unterwegs speichern. Der Browser kann den Speicher bei Platzmangel freigeben.</p>'+btn('saved','Zur Merkliste '+ic('arrow',17),'link-btn')+'<hr><h3>Über Lernstrom</h3><p class="small">'+lessons.length+' selbst produzierte Videos mit synthetischer deutscher Stimme. Die Reihenfolge wechselt jeden Tag. Neue Filme erscheinen mit Inhaltsupdates. Die Mathematica-Beispiele setzen freie Variablen voraus.</p><div class="row">'+btn('refresh',ic('redo',16)+'Auf Updates prüfen','ghost')+'</div><p class="small muted" style="margin-top:12px">Tastatur: ↑ und ↓ blättern, Leertaste pausiert, M schaltet den Ton um, Q öffnet das Quiz und B setzt ein Lesezeichen.</p>')
   $('import').addEventListener('change',readImport)
   const line=document.createElement('p')
   line.className='small'
   line.textContent='Mit „Quiz“ springst du zur Filmfrage. Tippe auf A, B oder C. Die Auflösung folgt automatisch und nur gewählte Antworten zählen. Zusätzliche Aufgaben findest du im Rechenweg oder unter Erklärung.'
   content.prepend(line)
 }
 function exportFile(){
   const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}))
   const a=document.createElement('a');a.href=url;a.download='lernstrom-'+dateKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
 }
 async function readImport(e){
   const f=e.target.files?.[0]
   if(!f)return
   try{
     if(f.size>1500000)throw Error()
     const data=JSON.parse(await f.text())
     if(!Array.isArray(data.saved)||!data.answers||!data.settings||!Array.isArray(data.days))throw Error()
     imported=sanitize(data,allLessons)
     $('importStatus').innerHTML='<div class="feedback"><p>Diese Datei enthält '+imported.saved.length+' gemerkte Videos und '+Object.keys(imported.seen).length+' gesehene Clips. Dein aktueller Stand wird ersetzt.</p>'+btn('confirmImport','Diesen Stand übernehmen','primary wide')+'</div>'
   }catch{imported=null;if($('importStatus'))$('importStatus').textContent='Diese Datei ist kein gültiger Lernstrom-Export.'}
 }
 async function offline(updatesOnly=false){
   if(offlineBusy)return
   const status=$('cacheStatus'),progress=$('downloadProgress')
   if(!('caches' in window)||!navigator.serviceWorker?.controller){status.textContent='Öffne die App einmal online neu, damit der Offline-Speicher bereit ist.';return}
   offlineBusy=true;let done=0
   for(const el of document.querySelectorAll('#downloads button'))el.disabled=true
   const plan=await downloadPlan()
   const list=updatesOnly?plan.updates:plan.missing
   try{
     const cache=await caches.open(cacheKey)
     progress.hidden=false;progress.max=list.length;progress.value=0
     for(const l of list){
       if(!saved(l.id))continue
       status.textContent='Speichere '+(done+1)+' von '+list.length+' …'
       for(const url of [posterURL(l),cardsURL(l),mediaURL(l)]){
         if(!await cache.match(url)){
           // A preceding <video> request can leave a partial response in the HTTP cache.
           const r=await fetch(url,{cache:'no-store'})
           if(r.status!==200&&r.status!==206)throw Error('offline')
           const bytes=await r.arrayBuffer(),isMovie=url===mediaURL(l)
           const expected=isMovie?l.bytes:url===cardsURL(l)?l.cardBytes:l.posterBytes
           if(!bytes.byteLength||bytes.byteLength!==expected)throw Error('incomplete')
           if(r.status===206&&r.headers.get('Content-Range')!=='bytes 0-'+(bytes.byteLength-1)+'/'+bytes.byteLength)throw Error('range')
           await cache.put(url,new Response(bytes,{headers:{
             'Content-Length':String(bytes.byteLength),'Content-Type':isMovie?'video/mp4':'image/webp','Accept-Ranges':'bytes'
           }}))
         }
       }
       if(!saved(l.id))await removeDownloads(l)
       else{
         // Keep the new version before pruning older cuts of this lesson.
         await removeDownloads(l,true)
         done++;progress.value=done
       }
     }
     status.textContent=done+(done===1?' Video ist':' Videos sind')+' offline verfügbar.'
   }catch{status.textContent=done+' von '+list.length+' gespeichert. Prüfe Verbindung und freien Speicher.'}
   finally{
     offlineBusy=false;progress.hidden=true
     if(mode==='saved'&&$('downloads')){
       const message=status.textContent
       await downloadOptions()
       if(done<list.length&&$('cacheStatus'))$('cacheStatus').textContent=message
     }
   }
 }
 async function removeDownloads(l,keepCurrent=false){
   if(!('caches' in window))return
   const cache=await caches.open(cacheKey)
   const urls=[mediaURL(l),posterURL(l),cardsURL(l)]
   const names=urls.map(url=>url.split('?')[0])
   for(const key of await cache.keys()){
     if(names.includes(key.url.split('?')[0])&&(!keepCurrent||!urls.includes(key.url)))await cache.delete(key)
   }
 }


 async function copy(value){
   try{await navigator.clipboard.writeText(value);notice('Kopiert')}
   catch{
     modal('copy','Zum Kopieren','<p>Markiere den Text zum Kopieren.</p><pre class="code" tabindex="0">'+esc(value)+'</pre>')
   }
 }
 async function share(){
   const url=new URL(location.href);url.search='';url.hash=test?'selbsttest':'clip/'+now().id
   if(navigator.share){try{await navigator.share({title:test?'Lernstrom · Selbsttest':now().title,url:url.href});return}catch(e){if(e.name==='AbortError')return}}
   await copy(url.href)
 }
 function toggleSave(){
   const l=now()
   if(saved(l.id)){
     state.saved=state.saved.filter(id=>id!==l.id)
     removeDownloads(l).then(()=>{if(!connected||onlyLocal)connectionChanged()}).catch(()=>{})
     notice('Aus der Merkliste entfernt')
   }else{state.saved.unshift(l.id);notice('Video gemerkt')}
   save();updateSave();notes()
 }
 function actions(act,el){
   const {key,id,idx,time}=el?.dataset||{}
   switch(act){
     case 'home':if(test)endTest();else if(sheet.open)close();break
     case 'selfTest':dailyTest(el.dataset.day);break
     case 'testProgress':testPanel();break
     case 'testEnd':testPanel(true);break
     case 'testReturn':endTest();break
     case 'testReplay':if(test)startTest(test.list);break
     case 'testOpen':if(test)startTest(test.results.skipped);break
     case 'testErrors':if(test)startTest(test.results.wrong);break
     case 'topics':case 'saved':case 'repeat':case 'history':browse(act);break
     case 'stats':stats();break
     case 'filter':filterMenu();break
     case 'choose':choose(key);break
     case 'shuffle':choose(stream.filter,true);break
     case 'selection':startSelection();break
     case 'byTask':startSelection(key);break
     case 'roundList':rounds(sections[0]);break
     case 'example':$('searchBox').value=search='7.4';refreshList();$('listHead').setAttribute('tabindex','-1');$('listHead').focus({preventScroll:true});break
     case 'rounds':rounds();break
     case 'section':rounds(key,true);break
     case 'task':taskPage(key);break
     case 'taskBack':taskBack(key);break
     case 'playRound':case 'quizRound':case 'markRound':openRound(key,act,el);break
     case 'shareSelection':if(collection)copy(location.origin+location.pathname+mixLink(stream.list.map(l=>l.id),now().id));break
     case 'questionStream':toggleQuestionStream();break
     case 'unseen':unseen=!unseen;refreshList();break
     case 'recent':recentFirst=!recentFirst;refreshList();break
     case 'libraryFilter':listFilter=key;refreshList();break
     case 'open':{
       const repeat=mode==='repeat'
       jump(id)
       if(repeat&&now().id===id){
         if(state.film[id]?.review&&now().quiz)playQuiz()
         else quiz()
       }
       break
     }
     case 'close':close();break
     case 'guide':guide();break
     case 'steps':steps();break
     case 'backstep':steps(step-1);break
     case 'nextstep':steps(step+1);break
     case 'quiz':quiz();break
     case 'filmquiz':playQuiz();break
     case 'cardquiz':quiz(false,true);break
     case 'morequiz':quiz(true);break
     case 'answer':answer(Number(idx));break
     case 'advance':close(false);move(1);break
     case 'save':toggleSave();break
     case 'play':player.toggle();break
     case 'full':player.full();break
     case 'speed':player.speed();break
     case 'sound':player.sound();break
     case 'unmute':player.sound(true,true);break
     case 'retry':player.retry();break
     case 'next':move(1);break
     case 'prev':move(-1);break
     case 'cue':close(false);player.seekTo(Number(time));player.start();break
     case 'tab':tab=key;notes();if(mode==='guide')guide(true);break
     case 'copy':copy(now().code);break
     case 'share':share();break
     case 'settings':settings();break
     case 'export':exportFile();break
     case 'import':$('import').click();break
     case 'confirmImport':
       if(imported){Object.assign(state,imported);save();location.reload()}
       break
     case 'refresh':checkUpdates(true);break
     case 'applyUpdate':applyUpdate();break
     case 'offline':offline();break
     case 'updateFiles':offline(true);break
     case 'localFeed':localFeed();break
   }
 }
 document.addEventListener('click',e=>{
   const el=e.target.closest('[data-act]')
   if(el&&!el.disabled){e.preventDefault();actions(el.dataset.act,el)}
 })
 sheet.addEventListener('cancel',e=>{e.preventDefault();close()})
 sheet.addEventListener('click',e=>{if(e.target===sheet)close()})
 content.addEventListener('change',e=>{
   const k=e.target.dataset.setting
   if(!['advance','loop','think'].includes(k))return
   state.settings[k]=e.target.checked
   if(k==='think')player.inFilm.tick()
   else if(e.target.checked){
     const other=k==='loop'?'advance':'loop'
     state.settings[other]=false;content.querySelector('[data-setting="'+other+'"]').checked=false
   }
   save()
 })
 window.addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return
   if(sheet.open){
     if(mode==='steps'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();steps(step+(e.key==='ArrowRight'?1:-1))}
     if(mode==='quiz'&&['1','2','3'].includes(e.key))answer(Number(e.key)-1)
     return
   }
   if(e.target.matches('input,textarea,select')||(e.key===' '&&e.target.closest('button')))return
   if(['1','2','3'].includes(e.key)&&player.inFilm.select(Number(e.key)-1)){e.preventDefault();return}
   const map={ArrowUp:'prev',ArrowDown:'next',j:'next',k:'prev',m:'sound',b:'save',q:'filmquiz',f:'full',' ':'play'}
   if(e.key==='Escape')$('movie').classList.remove('focus')
   if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();player.jump(e.key==='ArrowRight'?5:-5);return}
   const action=map[e.key]||map[e.key.toLowerCase()]
   if(action){e.preventDefault();actions(action)}
 })
 window.addEventListener('hashchange',()=>{
   if(location.hash==='#selbsttest')dailyTest()
   else if(location.hash.startsWith('#mix/')){
     const choice=readMix(location.hash,byId)
     if(test&&choice&&pool().some(l=>choice.ids.has(l.id)))restoreFeed()
     const next=fromLink()
     if(!next){notice('Diese Auswahl ist gerade nicht verfügbar.');return}
     if(sheet.open)close(false)
     stream=next;showClip(1)
   }else if(byId.has(linkId())&&pool().includes(byId.get(linkId()))){
     if(collection?.linked){
       if(sheet.open)close(false)
       collection=null;stream=new Stream(pool(),'all',dateKey(),linkId());showClip(1)
     }else jump(linkId())
   }
 })
 let upgrade=null,checking=false,lastCheck=0
 function applyUpdate(){
   if(!upgrade||!navigator.onLine){notice('Zum Aktualisieren brauchst du Internet.');return}
   if(offlineBusy){notice('Warte kurz, bis die Downloads fertig sind.');return}
   const target=new URL(location.href)
   target.searchParams.set('v',upgrade.version)
   location.replace(target.href)
 }
 async function checkUpdates(manual=false){
   if(checking||document.hidden||onlyLocal&&!manual)return
   if(!navigator.onLine){if(manual)notice('Zum Aktualisieren brauchst du Internet.');return}
   if(!manual&&Date.now()-lastCheck<900000)return
   checking=true;lastCheck=Date.now()
   try{
     const r=await fetch('./release.json?check='+Date.now(),{cache:'no-store'})
     if(!r.ok)throw Error('release')
     const info=await r.json()
     if(!/^[a-f0-9]{16}$/.test(info.version)||!Number.isInteger(info.count))throw Error('release')
     if(info.version===lib.version){
       if(manual)notice('Du hast den aktuellen Stand · '+lessons.length+' Videos')
       return
     }
     upgrade=info
     if(manual){applyUpdate();return}
     const extra=info.count-lessons.length
     $('update').textContent=extra>0?'+'+extra+(extra===1?' neues Video':' neue Videos'):'Update laden'
     $('update').hidden=false
     notice('Update verfügbar. Öffne den Fachfilter zum Laden.')
   }catch{
     if(manual)notice('Update gerade nicht erreichbar. Deine Videos bleiben verfügbar.')
   }finally{checking=false}
 }
 // Refresh the upcoming queue when the local calendar day changes, keeping the open video.
 const checkDay=()=>{
   if(!document.hidden)checkUpdates()
   if(!document.hidden&&!test&&stream.date!==dateKey()){
     stream=new Stream(listForStream(),stream.filter,dateKey(),now().id);$('prev').disabled=true;sideStats();notes()
   }
 }
 document.addEventListener('visibilitychange',checkDay)
 window.addEventListener('pageshow',checkDay)
 window.addEventListener('online',connectionChanged)
 window.addEventListener('offline',connectionChanged)
 const unavailable=location.hash.startsWith('#mix/')&&!collection
 setup()
 if(location.hash!=='#selbsttest'||!dailyTest())showClip()
 if(unavailable)notice('Diese Auswahl ist gerade nicht verfügbar. Du siehst deinen Feed.')
 if(connected)checkUpdates()
 if(!connected)notice(offlineText())
 if(warn)notice('Der Speicher deines Browsers ist eingeschränkt.')
 if('serviceWorker' in navigator&&window.isSecureContext){
   if(connected)navigator.serviceWorker.register('./sw.js?v='+lib.version,{updateViaCache:'none'}).catch(()=>{})
 }
}
boot().catch(error=>{
  console.error(error)
  const el=document.getElementById('error');el.hidden=false
  el.innerHTML='<h3>Der Feed konnte nicht laden.</h3><p>Öffne Lernstrom über die Website und prüfe die Verbindung.</p><button class="primary">Neu laden</button>'
  el.querySelector('button').onclick=()=>location.reload()
})
