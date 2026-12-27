"""Check the generated media and its public catalog. Run with Python 3 and FFmpeg."""
from pathlib import Path
import hashlib, json, subprocess, sys, array, math

base=Path(__file__).resolve().parents[1]/'docs'
catalog=json.loads((base/'library.json').read_text(encoding="utf-8"))['lessons']
def command(*args):
    return subprocess.check_output(args)
def audit(l):
    file=base/'media'/(l['id']+'.mp4')
    data=file.read_bytes()
    assert len(data)==l['bytes'] and data.index(b'moov')<data.index(b'mdat')
    assert hashlib.sha256(data+(base/'posters'/(l['id']+'.webp')).read_bytes()).hexdigest()[:12]==l['rev']
    cards=(base/'cards'/(l['id']+'.webp')).read_bytes()
    assert len(cards)==l['cardBytes'] and hashlib.sha256(cards).hexdigest()[:12]==l['cardRev']
    assert len((base/'posters'/(l['id']+'.webp')).read_bytes())==l['posterBytes']
    ss=json.loads(command('ffprobe','-v','error','-show_streams','-of','json',str(file)))['streams']
    assert len(ss)==2
    v,a=ss
    assert (v['codec_name'],v['width'],v['height'],v['pix_fmt'])==('h264',720,1280,'yuv420p')
    assert a['codec_name']=='aac' and int(a['sample_rate'])==48000
    assert abs(float(v['duration'])-l['seconds'])<.08 and abs(float(a['duration'])-l['seconds'])<.08
    sound=array.array('f',command('ffmpeg','-nostdin','-v','error','-xerror','-i',str(file),'-vn','-ac','1','-ar','48000','-f','f32le','-'))
    if sys.byteorder!='little':sound.byteswap()
    def rms(arr):
        return 10*math.log10(1e-14+sum(x*x for x in arr)/len(arr))
    level=rms(sound)
    assert -28<level<-11,(l['id'],level)
    peak=max(map(abs,sound))
    assert peak<1,(l['id'],peak)
    for s in l['scenes']:
        part=sound[round(s['start']*48000):round(s['end']*48000)]
        assert rms(part)>-36,(l['id'],s['start'])
    q=l['quiz']
    begin=q['start']
    def audio(start,end):
        return sound[round((begin+start)*48000):round((begin+end)*48000)]
    assert abs(begin+q['duration']-l['seconds'])<.01
    assert rms(audio(.1,q['askEnd']))>-36,(l['id'],'question')
    assert rms(audio(q['reveal'],q['duration']))>-36,(l['id'],'explanation')
    assert rms(audio(q['askEnd']+.6,q['reveal']-.6))<-36,(l['id'],'pause')
    raw=command('ffmpeg','-nostdin','-v','error','-xerror','-threads','3','-i',str(file),'-an','-vf','fps=2,scale=90:160','-pix_fmt','gray','-f','rawvideo','-')
    n=90*160
    frames=[raw[j:j+n] for j in range(0,len(raw),n)]
    assert len(set(frames))>len(l['scenes'])*2
    assert all(max(f)>155 for f in frames)
    art={hashlib.sha256(f[34*90:104*90]).digest() for f in frames}
    assert len(art)>len(l['scenes'])
    print(f"{l['id']:<17} {l['seconds']:5.1f}s  {level:5.1f} dBFS  {len(art)} illustration samples",flush=True)
wanted=set(sys.argv[1:])
assert wanted.issubset({l['id'] for l in catalog})
for lesson in catalog:
    if not wanted or lesson['id'] in wanted:audit(lesson)
print(len(catalog),'published videos;',round(sum(l['seconds'] for l in catalog)/60,2),'min')
