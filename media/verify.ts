import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { checkMetadata } from './checks'
import { available, encoder, ids, inputs, inspect, manifest, masterRoot, sha, webRoot } from './production'
import type { FilmInventory } from './types'

const flags=process.argv.slice(2)
const selected=flags.filter(a=>ids.includes(a))
const records=manifest()
const origin=flags.includes('--remote')?flags[flags.indexOf('--remote')+1]:null
if(flags.includes('--remote')&&!origin)throw Error('Provide a public asset base URL')
if(!selected.length){
  assert.deepEqual(records.films.map(f=>f.id),ids)
  assert.deepEqual(available(),ids)
  assert.equal(new Set(records.films.map(f=>f.sha256)).size,48)
}
const set=selected.length?records.films.filter(f=>selected.includes(f.id)):records.films
assert.equal(set.length,selected.length||48)
assert.equal(records.schema,1)
let bytes=0,seconds=0
async function published(entry:FilmInventory,base:string){
  const url=new URL(entry.asset,base.replace(/\/?$/,'/'))
  assert.equal(url.protocol,'https:')
  const partial=await fetch(url,{headers:{Range:'bytes=32-95'},signal:AbortSignal.timeout(30000)})
  assert.equal(partial.status,206,entry.asset+' seek status')
  assert.equal(partial.headers.get('content-range'),'bytes 32-95/'+entry.bytes)
  assert.equal((await partial.arrayBuffer()).byteLength,64)
  const r=await fetch(url,{signal:AbortSignal.timeout(90000)})
  assert.ok(r.ok&&r.body)
  assert.equal(new URL(r.url).protocol,'https:')
  const mime=r.headers.get('content-type')?.split(';')[0]
  assert.ok(mime==='video/mp4'||mime==='application/octet-stream','Unexpected media type '+mime)
  const etag=r.headers.get('etag')
  if(etag)assert.equal(partial.headers.get('etag'),etag)
  console.log(JSON.stringify({asset:entry.asset,mime,etag,seek:partial.status,redirected:r.redirected,host:new URL(r.url).host}))
  const hash=createHash('sha256')
  let size=0
  for await(const chunk of r.body){hash.update(chunk);size+=chunk.byteLength}
  assert.equal(size,entry.bytes)
  assert.equal(hash.digest('hex'),entry.sha256)
}
for(const entry of set){
  const {id}=entry
  const film=await checkMetadata(entry)
  assert.equal(inputs(id),entry.inputs,id+' changed. Run npm run films:changed.')
  if(origin)await published(entry,origin)
  else if(!flags.includes('--metadata')){
    const path=join(webRoot,entry.asset)
    assert.equal(sha(path),entry.sha256)
    const stats=inspect(path,film.duration,encoder())
    for(const k of Object.keys(stats) as (keyof typeof stats)[])assert.equal(entry[k],stats[k])
    if(flags.includes('--masters'))inspect(join(masterRoot,entry.asset),film.duration,encoder(),true)
  }
  bytes+=entry.bytes
  seconds+=entry.duration
  console.log(film.id,film.title,entry.frames,'frames')
}
console.log(JSON.stringify({count:set.length,seconds,bytes,meanKbps:bytes*8/(seconds*1000),mode:origin?'remote SHA and ranges':flags.includes('--metadata')?'metadata':'full decode'}))
