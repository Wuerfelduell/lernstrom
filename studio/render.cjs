/* Render without a browser. All voice recordings are external inputs, never tracked. */
const fs = require('node:fs')
const path = require('node:path')
const {spawn,execFileSync} = require('node:child_process')
const {once} = require('node:events')
const {makeFrame} = require('./art/compose.cjs')
const {lessons} = require('./catalog.cjs')
const base=path.resolve(__dirname,'..'), output=path.join(base,'docs')
const source=path.resolve(process.env.VOICE_DIR||path.join(base,'../Studio-Lokal/ton'))
const flags=process.argv.slice(2),selected=flags.filter(n=>!n.startsWith('-'))
const fps=24
// Leave headroom for true peaks and for the AAC encode on phone speakers.
const audioOptions=['-af','loudnorm=I=-17:TP=-3.0:LRA=9,aresample=48000,alimiter=limit=0.82:level=false:latency=true','-c:a','aac','-ac','1','-ar','48000','-b:a','96k','-metadata:s:a:0','language=deu']
function audioFile(id){
  const filename=['-mix','-klar',''].map(ext=>path.join(source,id+ext+'.wav')).find(f=>fs.existsSync(f))
  if (!filename) throw new Error('No approved narration for '+id)
  return filename
}
async function render(lesson){
  const id=lesson.id, audio=audioFile(id)
  const video=path.join(output,'media',id+'.mp4'),poster=path.join(output,'posters',id+'.webp')
  if(fs.existsSync(video)&&!flags.includes('--replace')&&!flags.includes('--audio'))return
  const q=lesson.quiz,secs=lesson.seconds
  const length=file=>Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',file],{windowsHide:true}))
  if (Math.abs(length(audio)-(q?.start??secs))>.12)throw new Error('Narration length mismatch for '+id)
  let audioInput=['-i',audio]
  if(q){
    const revised=path.join(source,'quiz-'+id+'-klar.wav')
    const fixed=fs.existsSync(revised),take=fixed?revised:audioFile(q.track)
    const start=fixed?0:q.offset
    if(length(take)+.04<start+q.duration)throw Error('Incomplete quiz track for '+id)
    const pre='aresample=48000,aformat=sample_fmts=fltp:channel_layouts=mono,asetpts=PTS-STARTPTS'
    audioInput.push('-ss',String(start),'-t',String(q.duration),'-i',take,'-filter_complex',
      '[1:a]'+pre+',apad,atrim=duration='+q.start+'[body];[2:a]'+pre+',apad,atrim=duration='+q.duration+'[tail];[body][tail]concat=n=2:v=0:a=1,'+audioOptions[1]+'[narration]')
  }
  const audioMap=['-map','0:v:0','-map',q?'[narration]':'1:a:0','-map_metadata','-1']
  const options=q?audioOptions.slice(2):audioOptions
  const temp=video+'.tmp'
  console.time(id)
  if(flags.includes('--audio')){
    if(Math.abs(length(video)-secs)>.12)throw Error('Run a full render for '+id)
    execFileSync('ffmpeg',['-hide_banner','-v','error','-y','-i',video,...audioInput,
      ...audioMap,'-c:v','copy','-movflags','+faststart',
      ...options,'-t',String(secs),'-f','mp4',temp],{windowsHide:true})
    fs.renameSync(temp,video)
    console.timeEnd(id)
    return
  }
  const frame=makeFrame(lesson)
  const encoder=spawn('ffmpeg',['-hide_banner','-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','720x1280','-r',String(fps),'-i','pipe:0',...audioInput,
    ...audioMap,
    '-c:v','libx264','-threads','4','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-profile:v','high','-level','3.1',
    '-g',String(fps*2),'-movflags','+faststart',
    ...options,'-t',String(secs),'-f','mp4',temp],{windowsHide:true,stdio:['pipe','ignore','inherit']})
  const finished=once(encoder,'close')
  try{
    for(let n=0;n<Math.ceil(fps*secs);n++){
      const buf=frame(n/fps).data()
      if(!encoder.stdin.write(buf))await once(encoder.stdin,'drain')
    }
    encoder.stdin.end()
    const [exit]=await finished
    if(exit!==0)throw new Error('ffmpeg exited with '+exit)
    fs.renameSync(temp,video)
    fs.writeFileSync(poster,frame(Math.min(2.2,lesson.scenes[0].end*.63)).toBuffer('image/webp',88))
    console.timeEnd(id);console.log((fs.statSync(video).size/1e6).toFixed(2)+' MB')
  }catch(e){encoder.kill();throw e}
}
async function main(){
  if(!selected.length&&!flags.includes('--all'))throw new Error('Supply lesson IDs or --all')
  for(const name of ['media','posters'])fs.mkdirSync(path.join(output,name),{recursive:true})
  const wanted=selected.length?selected.map(k=>lessons.find(l=>l.id===k)):lessons
  for(let lesson of wanted) {
    if(!lesson)throw new Error('Unknown lesson')
    await render(lesson)
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
