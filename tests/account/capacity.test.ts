import test from 'node:test'
import assert from 'node:assert/strict'
import {randomBytes,randomUUID} from 'node:crypto'
import {gzipSync,gunzipSync} from 'node:zlib'
import {Accounts} from '../../server/account'
import {SQLiteStore} from '../../server/sqlite'
import {Failure,type Journal} from '../../server/sync'
import type {Store} from '../../server/store'
import {transferable,type Entry} from '../../src/core/records'

const rawLimit=24*1024**2,storedLimit=4*1024**2
function note(i:number,text:string){
  const id='n'+i
  return {key:'note:'+id,rev:'r-'+i,at:1000+i,value:{id,title:'Course note',text,route:'/study'}}
}
const denied=(e:unknown)=>e instanceof Failure&&e.status===413&&e.code==='storage'
async function example(){
  // Use the private code path, but store every byte in disposable memory.
  const db=new SQLiteStore(':memory:')
  let address=''
  const memory:Store={mode:'private',read:k=>db.read(k),erase:(k,r)=>db.erase(k,r),
    replace:(k,r,b)=>{address=k;return db.replace(k,r,b)}}
  const service=new Accounts(memory,()=>Date.UTC(2026,11,31))
  const identity={handle:'storage_fixture',password:randomUUID()}
  const registered=await service.run({action:'register',...identity},'')
  assert.ok('code' in registered.body&&registered.body.code)
  const code=registered.body.code
  const original=registered.cookie!
  const read=async()=>(await db.read(address))!
  const reopen=async()=>JSON.parse(gunzipSync((await read()).value).toString()) as Journal
  const study=await reopen(),account=study.id
  const sync=async(changes:Entry[],cookie=original,cursor=study.revision)=>
    service.run({action:'sync',account,cursor,changes},cookie)
  const install=async()=>{
    for(const row of study.entries)assert.ok(transferable(row.entry))
    const raw=Buffer.from(JSON.stringify(study))
    const packed=gzipSync(raw,{level:6})
    assert.ok(raw.length<=rawLimit&&packed.length<=storedLimit)
    assert.ok(await db.replace(address,(await read()).etag,packed))
    return {raw:raw.length,packed:packed.length}
  }
  async function reopenAndRecover(){
    const current=await service.run({action:'login',...identity},'')
    assert.ok(current.cookie)
    const signed=await service.status(current.cookie)
    assert.ok('user' in signed.body&&signed.body.user?.id===account)
    const password=randomUUID()
    const recovered=await service.run({action:'recover',handle:identity.handle,password,recovery:code},'')
    assert.ok(recovered.cookie)
    const rotated=await service.run({action:'rotate',account,password},recovered.cookie)
    assert.ok(rotated.cookie&&'code' in rotated.body&&rotated.body.code)
    assert.equal((await service.status(recovered.cookie)).cookie,'')
    const result=await sync([],rotated.cookie,0)
    assert.ok('changes' in result.body)
    assert.ok(result.body.changes.length>0)
    const verify=async()=>{
      const after=await reopen()
      assert.equal(after.revision,study.revision)
      assert.equal(after.entries.length,study.entries.length)
      assert.ok(after.entries.every(({revision,entry},i)=>revision===study.entries[i].revision&&
        JSON.stringify(entry)===JSON.stringify(study.entries[i].entry)))
    }
    await verify()
    assert.equal((await service.status(current.cookie)).cookie,'')
    const left=await service.run({action:'logout',account},rotated.cookie)
    assert.equal(left.cookie,'')
    const reopened=await service.run({action:'login',handle:identity.handle,password},'')
    assert.ok(reopened.cookie)
    const again=await sync([],reopened.cookie,0)
    assert.ok('changes' in again.body&&again.body.changes.length>0)
    await verify()
  }
  return {study,read,install,sync,reopenAndRecover,close:()=>db.close()}
}

test('raw capacity reserves room for sign-in and recovery, even on an earlier full account',async t=>{
  const fixture=await example()
  t.after(fixture.close)
  const {study,install,sync,read,reopenAndRecover}=fixture
  const proposed=note(6000,'A new observation')
  const n=4150
  study.revision=n
  const records=Array.from({length:n},(_,i)=>({revision:i+1,entry:note(i,'')}))
  study.entries=records
  const incremental=Buffer.byteLength(JSON.stringify({revision:n+1,entry:proposed}))+1
  let space=rawLimit-2-incremental-Buffer.byteLength(JSON.stringify(study))
  for(const r of records){
    const next=Math.min(space,6000)
    r.entry.value.text='x'.repeat(next)
    space-=next
  }
  assert.equal(space,0)
  assert.equal((await install()).raw,rawLimit-2-incremental)
  const before=(await read()).etag
  await assert.rejects(sync([proposed]),denied)
  assert.equal((await read()).etag,before)
  // Recreate the final write accepted before the reserve existed.
  study.entries.push({revision:++study.revision,entry:proposed})
  assert.equal((await install()).raw,rawLimit-2)
  await reopenAndRecover()
})

test('the compressed cap leaves space for new sessions without discarding study records',async t=>{
  const fixture=await example()
  t.after(fixture.close)
  const {study,install,sync,read,reopenAndRecover}=fixture
  // Generate high-entropy text solely to exercise the compressed limit.
  // Size the last few records using the actual compressed fixture.
  const size=()=>gzipSync(JSON.stringify(study),{level:6}).length
  const append=(n:number)=>{
    const i=++study.revision
    study.entries.push({revision:i,entry:note(i,randomBytes(n).toString('base64'))})
  }
  for(let i=0;i<900;i++)append(4500)
  let room=storedLimit-size()
  for(let tries=0;room>6400&&tries<6;tries++){
    const add=Math.floor((room-4000)/4600)
    for(let i=0;i<add;i++)append(4500)
    room=storedLimit-size()
    if(!add)break
  }
  if(room>5100)append(Math.min(4500,room-4500))
  const profile=await install()
  assert.ok(profile.raw<rawLimit/2)
  assert.ok(storedLimit-profile.packed>1500&&storedLimit-profile.packed<8192)
  const before=(await read()).etag
  await assert.rejects(sync([note(6000,randomBytes(480).toString('base64'))]),denied)
  assert.equal((await read()).etag,before)
  // Exercise replacing metadata in an account filled before the reserve
  // existed. Fit the final note to the actual output of this runtime's gzip.
  if(storedLimit-profile.packed>4100)append(1100)
  const tail=note(++study.revision,'')
  study.entries.push({revision:study.revision,entry:tail})
  const chars=randomBytes(4500).toString('base64')
  let gap=storedLimit-size()
  for(let i=0;i<12&&(gap<8||gap>64);i++){
    const n=tail.value.text.length+Math.round((gap-36)*1.315)
    tail.value.text=chars.slice(0,Math.max(0,n))
    gap=storedLimit-size()
  }
  assert.ok(gap>=8&&gap<=64)
  await install()
  await reopenAndRecover()
})

test('an account at the key limit can retrieve, edit and recover existing records',async t=>{
  const fixture=await example()
  t.after(fixture.close)
  const {study,sync,install,read,reopenAndRecover}=fixture
  study.revision=35000
  study.entries=Array.from({length:35000},(_,i)=>({revision:i+1,entry:note(i,'first')}))
  await install()
  const before=(await read()).etag
  await assert.rejects(sync([note(35000,'one more')]),denied)
  assert.equal((await read()).etag,before)
  const edit={...note(34999,'revised'),at:50000,rev:'second'}
  const result=await sync([edit])
  assert.ok('acknowledged' in result.body&&result.body.acknowledged.length===1)
  study.entries[34999]={revision:++study.revision,entry:edit}
  await reopenAndRecover()
})
