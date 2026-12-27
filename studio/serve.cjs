const http=require('node:http'),path=require('node:path'),fs=require('node:fs')
const root=path.resolve(__dirname,'../docs')
const mime={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',json:'application/json; charset=utf-8',css:'text/css; charset=utf-8',svg:'image/svg+xml',webmanifest:'application/manifest+json',png:'image/png',woff2:'font/woff2',webp:'image/webp',mp4:'video/mp4'}
function server(){
 return http.createServer((req,res)=>{
  const finish=status=>{res.writeHead(status);res.end()}
  if(!['GET','HEAD'].includes(req.method))return finish(405)
  let rel
  try{rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/(?:lernstrom\/)?/,'')}catch{return finish(400)}
  const fn=path.resolve(root,rel||'index.html')
  if(!fn.startsWith(root+path.sep))return finish(403)
  const stat=fs.statSync(fn,{throwIfNoEntry:false})
  if(!stat?.isFile())return finish(404)
  const size=stat.size
  let start=0,end=size-1
  res.setHeader('Content-Type',mime[fn.split('.').at(-1)]||'application/octet-stream')
  res.setHeader('Cache-Control','no-cache')
  res.setHeader('Accept-Ranges','bytes')
  if(req.headers.range){
    const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range)
    if(!m)return finish(416)
    start=Number(m[1]);end=Math.min(end,Number(m[2]||end))
    if(start>end)return finish(416)
    res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
    res.statusCode=206
  }
  res.setHeader('Content-Length',Math.max(0,end-start+1))
  if(req.method==='HEAD'||!size)return res.end()
  fs.createReadStream(fn,{start,end}).on('error',()=>res.destroy()).pipe(res)
 })
}
if(require.main===module){
 const s=server()
 s.listen(Number(process.env.PORT)||4173,'127.0.0.1',()=>console.log('http://127.0.0.1:'+s.address().port+'/lernstrom/'))
}
module.exports=server
