import type {Plugin} from 'vite'
import {resolve} from 'node:path'
import {Readable} from 'node:stream'
import type {ServerResponse,IncomingMessage} from 'node:http'
import {endpoint} from './http.js'

export function localWorkspace():Plugin{
  let handler:Promise<ReturnType<typeof endpoint>>|undefined
  const load=()=>handler??=import('./sqlite.js').then(({SQLiteStore})=>endpoint(new SQLiteStore(resolve('.server/workshop.sqlite'))))
  async function serve(req:IncomingMessage,res:ServerResponse,next:()=>void){
    if((req.url??'').split('?')[0]!=='/api/workspace'){next();return}
    try{
      const host=req.headers.host??''
      if(!/^(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/.test(host)){res.statusCode=403;res.end();return}
      const headers=new Headers()
      for(const [k,v] of Object.entries(req.headers))if(typeof v==='string')headers.set(k,v)
      const init:RequestInit&{duplex?:'half'}={method:req.method,headers}
      if(req.method==='POST'){
        init.body=Readable.toWeb(req) as ReadableStream<Uint8Array>
        init.duplex='half'
      }
      const answer=await (await load())(new Request('http://'+host+req.url,init))
      res.statusCode=answer.status
      answer.headers.forEach((v,k)=>res.setHeader(k,v));res.end(Buffer.from(await answer.arrayBuffer()))
    }catch{res.statusCode=503;res.end('{"error":"Local account storage is unavailable."}')}
  }
  return {name:'local-accounts',configureServer(server){server.middlewares.use(serve)},configurePreviewServer(server){server.middlewares.use(serve)}}
}
