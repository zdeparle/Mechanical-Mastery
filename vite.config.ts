import {localWorkspace} from './server/dev.ts'
import {defineConfig} from 'vite'
import type {Plugin} from 'vite'
import {createReadStream,statSync} from 'node:fs'
import {join} from 'node:path'

/** Local proof reels stay in the private build directory. Never copy them into dist. */
function screeningRoom():Plugin{
  return {name:'local-screening-room',configureServer(server){
    server.middlewares.use((req,res,next)=>{
      const m=/^\/__(proofs|films)\/([\w.-]+(?:\/[\w.-]+)?\.(mp4|webp|json|vtt))$/.exec((req.url??'').split('?')[0])
      if(!m||m[2].includes('..')||!['GET','HEAD'].includes(req.method??''))return next()
      const file=join('.renders',m[1]==='films'?'web':'proofs',m[2])
      const size=statSync(file,{throwIfNoEntry:false})?.size
      if(!size){res.statusCode=404;res.end('No local proof.');return}
      res.setHeader('Content-Type',({mp4:'video/mp4',webp:'image/webp',json:'application/json',vtt:'text/vtt'} as Record<string,string>)[m[3]])
      res.setHeader('Cache-Control','private, no-store')
      res.setHeader('Accept-Ranges','bytes')
      const r=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range??'')
      const start=r?Number(r[1]):0,end=r?.[2]?Math.min(size-1,Number(r[2])):size-1
      if(start>end){res.statusCode=416;res.setHeader('Content-Range','bytes */'+size);res.end();return}
      if(r){res.statusCode=206;res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)}
      res.setHeader('Content-Length',end-start+1)
      if(req.method==='HEAD'){res.end();return}
      const stream=createReadStream(file,{start,end})
      stream.on('error',()=>res.destroy())
      res.on('close',()=>stream.destroy());stream.pipe(res)
    })
  }}
}
export default defineConfig({
  plugins:[screeningRoom(),localWorkspace()],
  server:{host:'127.0.0.1',fs:{deny:['.env','.env.*','*.{crt,pem,key,sqlite,sqlite-journal,db}','**/.git/**','**/.server/**','**/.renders/**','**/.cache/**']},watch:{ignored:['**/.renders/**','**/.cache/**','**/.server/**']}},
  build:{manifest:true,target:'es2022',assetsInlineLimit:1500},
  define:{'__BUILD__':JSON.stringify(process.env.VERCEL_GIT_COMMIT_SHA?.slice(0,8)||'local')}
})
