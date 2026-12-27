// The question, the timer and the explanation live in the MP4 itself.
// This optional layer keeps the physical tap targets aligned with object-fit.
const bounds=[402,541,680]
export function filmQuiz(video,root,onResult,prefs,resume){
 let current,question,pick=null,scored=false,phase='hidden',buttons=[]
 let held=false,offered=false,jumpingToAnswer=false
 function hold(flag){
   held=flag
   root.classList.toggle('thinking',flag)
 }
 const label=document.createElement('span')
 label.className='sr';label.setAttribute('aria-live','polite')
 root.append(label)
 const windowEl=document.createElement('div')
 windowEl.className='film-hitbox'
 root.append(windowEl)
 function fit(){
   const w=Math.min(video.clientWidth,video.clientHeight*9/16)
   const h=w*16/9
   windowEl.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(video.offsetLeft+(video.clientWidth-w)/2)+'px;top:'+(video.offsetTop+(video.clientHeight-h)/2)+'px'
 }
 const observer=new ResizeObserver(fit)
 observer.observe(video);observer.observe(root)
 function reset(lesson){
   current=lesson.id;question=lesson.quiz;pick=prefs.getPick?.(current)??null;scored=pick!==null;phase='hidden'
   hold(false);offered=false;jumpingToAnswer=false
   root.dataset.phase=phase;label.textContent=''
   windowEl.replaceChildren()
   if(!question)return
   buttons=question.choices.map((choice,j)=>{
     const btn=document.createElement('button')
     btn.type='button';btn.className='film-choice'
     btn.tabIndex=-1
     btn.setAttribute('aria-label','ABC'[j]+' · '+choice)
     btn.setAttribute('aria-pressed','false')
     btn.style.top=bounds[j]/12.8+'%'
     btn.addEventListener('click',()=>select(j))
     windowEl.append(btn)
     return btn
   })
   fit()
 }
 function tick(){
   if(!question)return
   const elapsed=video.currentTime-question.start
   const next=elapsed<0?'hidden':elapsed<question.reveal?'ask':'reveal'
   // WebKit can report 0 for seeking, seeked and playing just after
   // the user unmutes and resumes. Do not lose their pending answer.
   if(jumpingToAnswer&&next==='hidden'&&video.currentTime<.5)return
   if(next==='reveal'||next==='hidden')jumpingToAnswer=false
   if(held&&(!video.paused||!prefs.think||next!=='ask'||elapsed<question.askEnd))hold(false)
   // Let the question finish. A manual pause or seek must not start playback.
   const stop=prefs.think&&!offered&&!scored&&pick===null&&next==='ask'&&
     !video.paused&&!video.seeking&&elapsed>=question.askEnd+.22&&elapsed<question.reveal-.3
   if(stop){
     offered=true
     hold(true)
     video.pause()
   }
   if(stop||held)label.textContent='Denkpause. Wähle eine Antwort oder tippe zum Weiterspielen.'
   if(next===phase)return
   phase=next;root.dataset.phase=phase
   if(phase==='hidden'){
     if(!scored)pick=null
     label.textContent=''
   }
   if(phase==='ask'){
     fit();label.textContent=question.prompt+' '+question.choices.map((s,k)=>'ABC'[k]+' '+s).join('. ')+(held?' Denkpause.':'')
   }
   if(phase==='reveal'){
     label.textContent='Richtig ist '+question.choices[question.correct]+'. '+question.solution
     if(!scored&&pick!==null){
       scored=true
       onResult(current,pick===question.correct,pick)
     }
   }
   for(const [j,btn] of buttons.entries()){
     btn.tabIndex=phase==='ask'&&!scored?0:-1
     btn.setAttribute('aria-pressed',String(j===pick))
     btn.classList.toggle('miss',phase==='reveal'&&pick===j&&pick!==question.correct)
   }
 }
 function select(n){
   tick()
   if(!question||phase!=='ask'||scored||!buttons[n])return false
   pick=n
   for(const [j,b] of buttons.entries())b.setAttribute('aria-pressed',String(j===pick))
   label.textContent='Deine Wahl ist '+ 'ABC'[pick]+'.'
   if(held){
     hold(false)
     jumpingToAnswer=true
     video.currentTime=Math.max(video.currentTime,question.start+question.reveal-.65)
     resume()
   }
   return true
 }
 function hit(x,y){
   if(phase!=='ask')return false
   const n=buttons.findIndex(b=>{
     const r=b.getBoundingClientRect()
     return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom
   })
   return n>=0&&select(n)
 }
 for(const type of ['timeupdate','seeking','seeked','playing','ended'])video.addEventListener(type,tick)
 function beforeSeek(time){
   // A deliberate scrub or rewind always takes precedence over that jump.
   jumpingToAnswer=false
   if(question&&time<question.start&&!scored)pick=null
 }
 return {reset,select,hit,tick,beforeSeek}
}
