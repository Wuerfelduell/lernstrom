import {icon} from './icons.js'
import {secondsText, speeds} from './engine.js'
import {filmQuiz} from './film-quiz.js'
const $=id=>document.getElementById(id)
export function makePlayer({state,save,move,watched,onStart,notice,cachedMovie,offline,onFilmResult,questionStream,getTest=()=>null}){
 const video=$('film'),screen=$('screen'),wrapper=$('movie'),seek=$('seek'),glass=$('glass')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const prefs=state.settings
 const inFilm=filmQuiz(video,$('filmQuiz'),onFilmResult,{
   get think(){return !!getTest()||prefs.think},
   getPick:id=>getTest()?.answers.get(id)
 },start)
 let active,seq=0,lastTime=0,watchedFor=0,marked=false,timer,lock=false,bufferTimer,ended=false,rememberPlaying=false,ducked=false
 let startCount=false,blocked=false,localURL=null
 const mainSound=()=>{
   for (const id of ['sound','soundSmall']){
     $(id).innerHTML=icon(video.muted?'muted':'sound',id==='sound'?19:22)
     $(id).setAttribute('aria-label',video.muted?'Ton einschalten':'Stummschalten')
     $(id).title=video.muted?'Ton einschalten (M)':'Stummschalten (M)'
   }
   $('unlock').hidden=!video.muted||$('error').hidden===false||ducked
   $('unlockCompact').hidden=$('unlock').hidden
   $('unlock').innerHTML=icon('sound',16)+'Mit Ton abspielen'
 }
 function update(){
   $('play').innerHTML=icon(video.paused?(ended?'redo':'play'):'pause',17,!ended)
   const label=video.paused?(ended?'Wiedergeben':'Video abspielen'):'Pausieren'
   $('play').setAttribute('aria-label',label)
   glass.setAttribute('aria-label',label)
   $('speed').textContent=String(prefs.speed).replace('.',',')+'×'
   $('indicator').innerHTML=icon(ended?'redo':'play',30,!ended)
   $('indicator').hidden=!video.paused||!$('error').hidden||!$('loading').hidden
   mainSound()
 }
 function paint(){
   const value=Number(video.currentTime)||0,duration=Number.isFinite(video.duration)?video.duration:active?.seconds||0
   if(!lock){seek.max=duration||1;seek.value=value}
   seek.style.setProperty('--fill',100*Number(seek.value)/Number(seek.max)+'%')
   const time=secondsText(Number(seek.value))+' / '+secondsText(duration)
   $('time').textContent=time
   seek.setAttribute('aria-valuetext',time)
 }
 function showLoader(){
   clearTimeout(bufferTimer)
   bufferTimer=setTimeout(()=>{if(!video.paused&&video.readyState<3&&$('error').hidden){$('loading').hidden=false;update()}},580)
 }
 function hideLoader(){clearTimeout(bufferTimer);$('loading').hidden=true}
 async function showError(){
   if(video.networkState===0||video.error?.code===1)return
   if(!localURL&&active){
     const ref=seq,file=await cachedMovie(active)
     if(ref!==seq)return
     if(file){
       localURL=URL.createObjectURL(file)
       video.src=localURL;video.load();start()
       return
     }
   }
   hideLoader()
   $('error').hidden=false
   $('error').innerHTML='<h3>Video nicht verfügbar</h3><p>'+(offline()?(localURL?'Dieser Browser kann das gespeicherte Video gerade nicht abspielen.':'Dieser Clip ist noch nicht offline gespeichert.'):'Prüfe die Verbindung oder lade den Clip noch einmal.')+'</p><button class="primary" data-act="steps">Schritt für Schritt</button><button class="ghost" data-act="cardquiz">Quiz zum Film</button><button class="ghost" data-act="retry">Neu laden</button><button data-act="next" class="link-btn">Weiter '+icon('arrow',18)+'</button>'
   update()
 }
 async function start(){
   if(!active||!$('error').hidden||$('sheet').open||document.hidden)return
   if(video.ended){inFilm.reset(active);video.currentTime=initialTime()}
   ended=false
   const ref=seq
   try{await video.play();blocked=false}
   catch(e){
     if(seq!==ref||e.name==='AbortError')return
     if(e.name==='NotAllowedError'&&!video.muted){
       video.muted=true;blocked=true;ducked=false
       try{await video.play()}catch{video.pause()}
     }
   }
   if(ref===seq)update()
 }
 function toggle(){if(video.paused)start();else video.pause()}
 function sound(on,reset=false){
   const unmute=on??video.muted
   const thinking=$('filmQuiz').classList.contains('thinking')
   const inQuiz=active?.quiz&&video.currentTime>=active.quiz.start
   if(reset&&unmute&&(video.muted||blocked)&&video.currentTime>1.3&&!thinking){
     // Keep a quiz jump and its selected answer when turning on speech.
     if(inQuiz)seekTo(active.quiz.start+(video.currentTime>=active.quiz.start+active.quiz.reveal?active.quiz.reveal:0))
     else seekTo(0)
   }
   video.muted=!unmute;prefs.muted=video.muted;ducked=video.muted;blocked=false
   mainSound();save()
   if(unmute&&video.paused&&!thinking)start()
 }
 async function load(l,dir=0){
   const prior=active
   if(prior&&dir&&!reduce.matches&&prior.id!==l.id){
     const still=$('still')
     still.hidden=false;still.style.backgroundImage='url("'+video.poster+'")'
     const anim=still.animate([{transform:'translateY(0)'},{transform:'translateY('+(-100*dir)+'%)'}],{duration:245,easing:'cubic-bezier(.22,.72,.24,1)'})
     anim.onfinish=()=>{if(!still.getAnimations().length)still.hidden=true}
     video.animate([{transform:'translateY('+(100*dir)+'%)'},{transform:'translateY(0)'}],{duration:245,easing:'cubic-bezier(.22,.72,.24,1)'})
   }
   video.pause();seq++;active=l;marked=false;startCount=false;watchedFor=0;lastTime=0;ended=false
   inFilm.reset(l)
   $('error').hidden=true;hideLoader();showLoader()
   video.setAttribute('aria-label',l.title)
   video.poster='./posters/'+l.id+'.webp?v='+l.rev
   const ref=seq
   const file=offline()?await cachedMovie(l):null
   if(ref!==seq)return
   if(localURL)URL.revokeObjectURL(localURL)
   localURL=file?URL.createObjectURL(file):null
   video.src=localURL||'./media/'+l.id+'.mp4?v='+l.rev
   video.muted=prefs.muted;video.defaultPlaybackRate=prefs.speed;video.playbackRate=prefs.speed
   video.load();paint();update();start()
 }
 function speed(){
   prefs.speed=speeds[(speeds.indexOf(prefs.speed)+1)%speeds.length]
   video.playbackRate=prefs.speed;save();update()
   notice('Tempo '+$('speed').textContent)
 }
 function seekTo(time){
   const target=Math.max(0,Math.min(time,video.duration||active.seconds))
   inFilm.beforeSeek(target)
   video.currentTime=target;lastTime=target;paint()
 }
 async function full(){
   if(document.fullscreenElement){await document.exitFullscreen();return}
   if(wrapper.classList.contains('focus')){wrapper.classList.remove('focus');return}
   if(wrapper.requestFullscreen){try{await wrapper.requestFullscreen();return}catch{}}
   wrapper.classList.add('focus')
 }
 function modalPause(){rememberPlaying=!video.paused;video.pause()}
 function resume(play=true){if(play&&rememberPlaying)start();rememberPlaying=false}
 video.addEventListener('timeupdate',()=>{
   const step=video.currentTime-lastTime;lastTime=video.currentTime
   if(step>0&&step<1.6&&!video.seeking&&!document.hidden)watchedFor+=step
   if(watchedFor>1&&!startCount){startCount=true;onStart(active.id)}
   if(!marked&&watchedFor>=active.seconds*.8){marked=true;watched(active.id)}
   paint()
 })
 video.addEventListener('ended',()=>{
   ended=true;update()
   if(getTest()){
     if(!$('sheet').open&&!document.hidden)move(1)
     return
   }
   if(prefs.loop){inFilm.reset(active);seekTo(initialTime());start();return}
   if(prefs.advance&&!$('sheet').open&&!document.hidden)move(1)
 })
 video.addEventListener('pause',()=>{hideLoader();update()})
 video.addEventListener('playing',()=>{hideLoader();update()})
 video.addEventListener('waiting',showLoader)
 function initialTime(){return questionStream()&&active?.quiz?active.quiz.start+.05:0}
 video.addEventListener('loadedmetadata',()=>{
   video.playbackRate=prefs.speed
   const point=initialTime()
   if(point>0)seekTo(point)
   paint()
 })
 video.addEventListener('error',showError)
 video.addEventListener('volumechange',mainSound)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()})
 seek.addEventListener('pointerdown',()=>{lock=true})
 seek.addEventListener('input',()=>{seekTo(Number(seek.value))})
 for(const event of ['pointerup','pointercancel','change','blur'])seek.addEventListener(event,()=>{lock=false;paint()})
 let drag=null
 glass.addEventListener('pointerdown',ev=>{
   if(!ev.isPrimary||ev.button!==0)return
   drag={x:ev.clientX,y:ev.clientY,id:ev.pointerId,at:performance.now()}
   glass.setPointerCapture(ev.pointerId)
 })
 glass.addEventListener('pointermove',ev=>{
   if(!drag||ev.pointerId!==drag.id||reduce.matches)return
   const dy=ev.clientY-drag.y
   if(Math.abs(dy)>10)video.style.transform='translateY('+Math.max(-64,Math.min(64,dy*.28))+'px)'
 })
 function resetDrag(){drag=null;video.style.transform=''}
 glass.addEventListener('pointercancel',resetDrag)
 glass.addEventListener('lostpointercapture',resetDrag)
 glass.addEventListener('pointerup',ev=>{
   if(!drag||ev.pointerId!==drag.id)return
   let dx=ev.clientX-drag.x,dy=ev.clientY-drag.y,dt=performance.now()-drag.at
   resetDrag()
   if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>(dt<310?29:52))move(dy<0?1:-1)
   else if(Math.abs(dx)+Math.abs(dy)<15&&!inFilm.hit(ev.clientX,ev.clientY))toggle()
 })
 glass.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();toggle()}})
 let accumulated=0,lastWheel=0,lastSwitch=-1000
 document.querySelector('.reel').addEventListener('wheel',ev=>{
   if(ev.ctrlKey||Math.abs(ev.deltaX)>Math.abs(ev.deltaY))return
   ev.preventDefault()
   const clock=performance.now()
   if(clock-lastWheel>160||Math.sign(accumulated)!==Math.sign(ev.deltaY))accumulated=0
   lastWheel=clock
   if(clock-lastSwitch<530)return
   accumulated+=ev.deltaY*(ev.deltaMode===1?20:1)
   if(Math.abs(accumulated)>38){move(Math.sign(accumulated));lastSwitch=clock;accumulated=0}
 },{passive:false})
 return {load,start,toggle,sound,speed,full,resume,modalPause,seekTo,video,update,inFilm,
   jump:dt=>seekTo(video.currentTime+dt),retry:()=>load(active)}
}
