"""Verify the Pages upload using small byte ranges, including file lengths."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import hashlib
from http.client import HTTPSConnection
import json
import subprocess
import sys
import threading
import time

ROOT=Path(__file__).absolute().parents[1]/'docs'
POOL=threading.local()
HOST='wuerfelduell.github.io'
PREFIX='/lernstrom/'
REF=subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT.parent,text=True).strip() if '--head' in sys.argv else None

def original(file):
    if not REF:
        return file.read_bytes()
    return subprocess.check_output(['git','show',REF+':docs/'+file.relative_to(ROOT).as_posix()],cwd=ROOT.parent)

def sources():
    if not REF:
        return [f for root in (ROOT,ROOT/'fonts') for f in root.iterdir() if f.is_file()]
    names=subprocess.check_output(['git','ls-tree','--name-only','-r','-z',REF+':docs'],cwd=ROOT.parent)
    return [ROOT/name.decode() for name in names.split(b'\0') if name]

def response(url, headers):
    if not hasattr(POOL,'client'):
        POOL.client=HTTPSConnection(HOST,timeout=22)
    POOL.client.request('GET',PREFIX+url,headers=headers)
    return POOL.client.getresponse()

def check(job):
    file,link,prefix=job
    size=file.stat().st_size if prefix else 0
    error=''
    for attempt in range(3):
        try:
            if prefix:
                r=response(link,{'Range':'bytes=0-127'})
                if r.status!=206 or r.getheader('Content-Range')!='bytes 0-127/'+str(size):
                    raise ValueError(f'wrong range {r.status} {r.getheader("Content-Range")}')
                if r.getheader('Content-Type','').split(';')[0]!=('video/mp4' if file.suffix=='.mp4' else 'image/webp'):
                    raise ValueError('wrong mime')
                with file.open('rb') as f:
                    if f.read(128)!=r.read():raise ValueError('first 128 bytes differ')
            else:
                r=response(link,{})
                if r.status!=200:raise ValueError('HTTP '+str(r.status))
                expected=original(file)
                received=r.read(len(expected)+1)
                if received!=expected:
                    first=next((k for k,(a,b) in enumerate(zip(received,expected)) if a!=b),None)
                    raise ValueError(f'different version. Expected {len(expected)}, received {len(received)}, first mismatch {first}, hash {hashlib.sha256(received).hexdigest()[:10]}, modified {r.getheader("Last-Modified")}')
            return None
        except Exception as exc:
            error=str(exc)
            POOL.client.close()
            if attempt<2: time.sleep(1.3*(attempt+1))
    return file.name+' · '+error

def verify():
    catalog=json.loads(original(ROOT/'library.json'))
    clips=catalog['lessons']
    stamp=hashlib.sha256(original(ROOT/'sw.js')).hexdigest()[:12]
    jobs=[]
    fresh='?rev='+stamp if '--fresh' in sys.argv else ''
    for f in sources():
        if f.suffix in {'.js','.css','.html','.json','.svg','.webmanifest','.png','.woff2'}:
            jobs.append((f,f.relative_to(ROOT).as_posix()+fresh,False))
    for lesson in ([] if '--core' in sys.argv else clips):
        for folder,ext in [('media','.mp4'),('posters','.webp'),('cards','.webp')]:
            rel=folder+'/'+lesson['id']+ext
            rev=lesson['cardRev' if folder=='cards' else 'rev']
            jobs.append((ROOT/rel,rel+'?v='+rev,True))
    with ThreadPoolExecutor(max_workers=4) as ex:
        failures=[f for f in ex.map(check,jobs) if f]
    print(f'{len(clips)} clips in catalogue, {len(jobs)} file checks. Failures: {len(failures)}.')
    if failures:
        print('\n'.join(failures[:12]))
        sys.exit(1)
if __name__=='__main__':verify()
